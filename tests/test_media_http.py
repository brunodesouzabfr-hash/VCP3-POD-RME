import importlib.util
import json
import os
import shutil
import subprocess
import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from http.server import ThreadingHTTPServer
from api import server
from ingestion import add, build


@unittest.skipUnless(
    shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg requerido"
)
class MediaHttp(unittest.TestCase):
    def test_review_auth_range_and_video_playback(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            media = folder / "sample.mp4"
            subprocess.run(
                [
                    "ffmpeg",
                    "-loglevel",
                    "error",
                    "-f",
                    "lavfi",
                    "-i",
                    "color=c=gray:s=160x120:d=1",
                    "-c:v",
                    "libx264",
                    "-pix_fmt",
                    "yuv420p",
                    str(media),
                ],
                check=True,
            )
            catalog = dict(
                documents={},
                equipment={
                    "LAB": dict(id="LAB", modelo="Teste", funcao="", fabricante="")
                },
                media={},
                resources={},
                training=[],
                components=[],
                failures=[],
                external=[],
            )
            (folder / "catalog.json").write_text(json.dumps(catalog), encoding="utf-8")
            with (
                patch.object(add, "PRIVATE", folder),
                patch.object(build, "PRIVATE", folder),
                patch.object(server, "PRIVATE", folder),
                patch.dict(os.environ, {"RME_API_TOKEN": "test-local"}),
            ):
                server.snapshot.cache_clear()
                with add.db() as c:
                    id = add.stage(c, media.read_bytes(), media.name, "teste")[0]
                    c.commit()
                    self.assertNotIn(
                        id, server.Library(folder / "catalog.json").data["media"]
                    )
                    add.approve(c, id, "LAB", "Teste de reprodução")
                http = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
                th = threading.Thread(target=http.serve_forever, daemon=True)
                th.start()
                base = f"http://127.0.0.1:{http.server_port}"
                try:
                    with self.assertRaises(HTTPError) as ctx:
                        urlopen(base + "/api/v1/file/" + id)
                    self.assertEqual(ctx.exception.code, 401)
                    headers = {
                        "Authorization": "Bearer test-local",
                        "Range": "bytes=0-99",
                    }
                    with urlopen(
                        Request(base + "/api/v1/file/" + id, headers=headers)
                    ) as r:
                        self.assertEqual(r.status, 206)
                        self.assertEqual(r.read(), media.read_bytes()[:100])
                        self.assertEqual(r.headers["Content-Type"], "video/mp4")
                    with urlopen(
                        Request(
                            base + "/api/v1/thumb/" + id,
                            headers={"Authorization": "Bearer test-local"},
                        )
                    ) as r:
                        self.assertEqual(r.headers["Content-Type"], "image/webp")
                    if (
                        (server.ROOT / "dist/index.html").exists()
                        and shutil.which("chromium")
                        and importlib.util.find_spec("playwright")
                    ):
                        from playwright.sync_api import sync_playwright

                        with sync_playwright() as pw:
                            b = pw.chromium.launch(
                                executable_path=shutil.which("chromium"),
                                args=["--no-sandbox"],
                            )
                            p = b.new_page(
                                http_credentials={
                                    "username": "rme",
                                    "password": "test-local",
                                }
                            )
                            p.goto(base + "/#/media/" + id)
                            p.locator(".teamChoices button[data-team=BLUE]").click()
                            p.locator(".rmeStartup").wait_for(state="hidden")
                            p.locator("video").wait_for()
                            p.locator("video").evaluate("v=>v.play()")
                            p.locator("video").evaluate(
                                "v => new Promise((resolve, reject) => {"
                                "if (v.currentTime > 0) return resolve(true);"
                                "const timer = setTimeout(() => reject(new Error('video did not advance')), 5000);"
                                "v.addEventListener('timeupdate', () => { if (v.currentTime > 0) { clearTimeout(timer); resolve(true); } }, {once:true});"
                                "})"
                            )
                            p.get_by_label("Anotação temporal desta sessão").fill(
                                "Teste local"
                            )
                            p.get_by_role(
                                "button", name="Marcar instante atual"
                            ).click()
                            p.get_by_role(
                                "button", name="Teste local", exact=False
                            ).wait_for()
                            b.close()
                finally:
                    http.shutdown()
                    http.server_close()
                    th.join()
                    server.snapshot.cache_clear()
