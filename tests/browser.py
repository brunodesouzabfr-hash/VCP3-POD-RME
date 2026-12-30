"""Real-data browser acceptance checks. Uses a temporary, loopback-only server."""

import os
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen
from urllib.error import URLError
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with socket.socket() as s:
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
url = f"http://127.0.0.1:{port}"
proc = subprocess.Popen(
    [sys.executable, "-m", "api.server", "--port", str(port)],
    cwd=root,
    env={**os.environ, "RME_ALLOW_OFFLINE": "1", "RME_API_TOKEN": ""},
)
try:
    for i in range(80):
        try:
            with urlopen(url + "/api/v1/catalog", timeout=3) as r:
                assert r.status == 200
            break
        except URLError:
            time.sleep(0.1)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_PATH") or shutil.which("chromium"), args=["--no-sandbox", "--disable-dev-shm-usage"]
        )
        ctx = browser.new_context(viewport={"width": 1440, "height": 1000})
        p = ctx.new_page()
        errors = []
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(url + "/#/library")
        p.locator(".teamChoices button[data-team=BLUE]").click()
        p.get_by_role("heading", name="Biblioteca técnica", exact=True).wait_for()
        p.get_by_role("search").locator("input").fill("VSOP-024")
        p.get_by_role("button", name="Pesquisar", exact=True).click()
        p.locator("main a.row").first.click()
        p.get_by_role("button", name="Favoritar", exact=True).click()
        p.get_by_role("button", name="Guardar texto offline").click()
        p.get_by_text("Cópia textual salva", exact=False).wait_for()
        assert p.locator("a[download]").get_attribute("href") == "/api/v1/file/D002"
        p.goto(url + "/#/favorites")
        assert p.locator("main a.row").count() == 2
        p.goto(url + "/#/gallery/KOMFI")
        p.locator(".mediaCard").first.click()
        p.locator(".viewer img").wait_for()
        assert p.locator(".viewer img").evaluate("im=>im.complete && im.naturalWidth>0")
        p.get_by_role("button", name="Ampliar").click()
        p.locator(".viewer.zoom").wait_for()
        p.goto(url + "/#/diagnosis/KOMFI")
        p.locator("textarea").fill("papel")
        for _ in range(6):
            p.get_by_role("button", name="Continuar", exact=True).click()
        p.get_by_role("button", name="Consultar evidências").click()
        p.get_by_role("heading", name="Referências encontradas").wait_for()
        assert p.locator('a[href*="/document/"]').count() > 0
        p.goto(url + "/#/alarms")
        p.get_by_label("Código literal").fill("010E")
        p.get_by_text("JAM 010E em folha longa").click()
        p.get_by_text("Hipóteses a verificar").wait_for()
        p.goto(url + "/#/training/TR02-001")
        for _ in range(3):
            p.get_by_role("button", name="Continuar", exact=True).click()
        p.get_by_role("button", name="O procedimento vigente", exact=False).click()
        p.get_by_text("Correto.", exact=False).wait_for()
        p.set_viewport_size({"width": 390, "height": 844})
        p.goto(url + "/#/home")
        p.locator('.guideNav a[href="#/menu"]').click()
        p.get_by_text('ACERVO TÉCNICO',exact=True).click()
        p.get_by_role('link', name='Mapa operacional').click()
        p.get_by_role("heading", name="Mapa da operação POD").wait_for()
        p.locator(".maplinks").get_by_text("Vareo PRO", exact=True).click()
        p.get_by_role("heading", name="Vareo PRO", exact=True).wait_for()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.get_by_role("button", name="Ativar modo escuro").click()
        assert p.locator("html").get_attribute("data-theme") == "dark"
        p.evaluate("navigator.serviceWorker.ready")
        p.wait_for_function("!!navigator.serviceWorker.controller")
        ctx.set_offline(True)
        p.reload(wait_until="domcontentloaded")
        p.get_by_role("heading", name="Consulta offline").wait_for()
        p.get_by_role("button", name="D002", exact=False).click()
        p.locator(".docbody details").first.wait_for()
        p.get_by_role("button", name="Excluir cópia").click()
        p.get_by_text("Nenhuma cópia disponível", exact=False).wait_for()
        assert not errors, errors
        browser.close()
    print(
        "OK: busca, original, favorito, galeria, zoom, diagnóstico, alarme, trilha, mapa, viewport móvel, tema e cópia offline."
    )
finally:
    proc.terminate()
    proc.wait()
