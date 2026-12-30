"""Real startup regression after npm run build:site."""
import functools
import os
import http.server
import shutil
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def serve(directory):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(directory))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_port}"

def main():
    demo, url = serve(ROOT / "site")
    local, local_url = serve(ROOT / "dist")
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium"), args=["--no-sandbox", "--disable-dev-shm-usage"])
            for width in (320, 375, 390, 768, 1024, 1440):
                ctx = browser.new_context(viewport={"width": width, "height": 844})
                page = ctx.new_page()
                # Hold the intro timer while decoding its image on slower CI hosts.
                page.clock.install(time="2026-12-29T10:00:00Z")
                page.clock.pause_at("2026-12-29T10:01:00Z")
                errors = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.goto(url, wait_until="domcontentloaded")
                intro = page.get_by_role("region", name="Abertura VCP3 POD")
                intro.wait_for()
                assert intro.get_by_text("VCP3 · GRU9").is_visible()
                logo = intro.get_by_alt_text("Identidade RME VCP3").element_handle()
                fr = intro.get_by_alt_text("Logo Franco Romeu").element_handle()
                fr.evaluate("(img) => img.decode()")
                assert fr.evaluate("(img) => img.naturalWidth") > 0
                assert intro.get_by_text("Desenvolvido e criado por").is_visible()
                logo.evaluate("(img) => img.decode()")
                assert logo.evaluate("(img) => img.naturalWidth") == 1254
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                if width == 390:
                    if os.environ.get("STARTUP_SCREENSHOT"):
                        page.screenshot(path=os.environ["STARTUP_SCREENSHOT"])
                    intro.get_by_role("button", name="Ir ao aplicativo").evaluate("b=>b.click()")
                page.clock.resume()
                page.locator(".chooser img").first.wait_for(timeout=6000)
                intro.wait_for(state="hidden",timeout=4000)
                assert intro.count() == 0
                assert not errors, errors
                ctx.close()
            reduced = browser.new_context(reduced_motion="reduce", viewport={"width": 390, "height": 844})
            page = reduced.new_page()
            page.goto(url)
            page.locator(".chooser img").first.wait_for(timeout=6000)
            page.locator(".rmeStartup").wait_for(state="hidden",timeout=4000)
            assert page.get_by_role("region", name="Abertura VCP3 POD").count() == 0
            reduced.close()
            # A non-demo API error must reveal the existing offline/error view.
            ctx = browser.new_context(service_workers="block")
            page = ctx.new_page()
            page.route("**/api/v1/catalog", lambda r: r.fulfill(status=503, content_type="application/json", body='{"error":"Base indisponível"}'))
            page.goto(local_url)
            page.get_by_role("heading", name="Consulta offline", exact=True).wait_for(timeout=6000)
            page.locator(".rmeStartup").wait_for(state="hidden",timeout=4000)
            assert page.get_by_role("region", name="Abertura VCP3 POD").count() == 0
            ctx.close()
            # A stalled API must not trap users in the introduction.
            ctx = browser.new_context(service_workers="block")
            page = ctx.new_page()
            pending = []
            page.route("**/api/v1/catalog", lambda r: pending.append(r))
            page.goto(local_url)
            page.get_by_role("region", name="Abertura VCP3 POD").wait_for(state="hidden", timeout=6000)
            page.get_by_text("Carregando a biblioteca técnica…").wait_for()
            for request in pending:
                request.abort()
            page.get_by_role("heading", name="Consulta offline", exact=True).wait_for(timeout=6000)
            ctx.close()
            browser.close()
        print("PASS: 6 viewports, logo, skip, reduced motion, API error and timeout.")
    finally:
        demo.shutdown()
        local.shutdown()

if __name__ == "__main__":
    main()
