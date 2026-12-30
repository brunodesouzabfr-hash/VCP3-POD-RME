"""Local browser acceptance against the existing approved catalog.
No machine is operated, and no evidence or new file is sent to any service.
The test fixture mirrors the static snapshot contract, without copying media
objects. The actual publishing build remains a separate check.
"""
import functools
import http.server
import json
import os
from pathlib import Path
import shutil
import tempfile
import threading
from playwright.sync_api import sync_playwright
from api.library import Library, STOP, SYN

ROOT=Path(__file__).resolve().parents[1]

def main():
    lib=Library(ROOT/"acervo/catalog.json")
    data=lib.data
    items={}
    for singular,plural in dict(document="documents",equipment="equipment",media="media",failure="failures",training="training",component="components",source="external").items():
        col=data[plural]
        items[singular]={v["id"]:v for v in (col.values() if isinstance(col,dict) else col)}
    with tempfile.TemporaryDirectory() as tmp:
        dest=Path(tmp)
        shutil.copytree(ROOT/"dist",dest,dirs_exist_ok=True)
        payload=dict(mode="portable",catalog=dict(lib.overview(),offline=False),items=items,resources={},rows=lib.rows,stop=sorted(STOP),synonyms=[sorted(x) for x in SYN])
        (dest/"snapshot.js").write_text("globalThis.RME_SNAPSHOT = "+json.dumps(payload,ensure_ascii=False).replace("<",r"\u003c")+";",encoding="utf8")
        html=(dest/"index.html").read_text(encoding="utf8").replace('<script type="module"','<script src="/snapshot.js"></script><script type="module"')
        (dest/"index.html").write_text(html,encoding="utf8")
        server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=tmp))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as pw:
                b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
                page=b.new_page(viewport={"width":390,"height":844})
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.clock.install(time="2026-12-30T14:59:00Z")
                page.clock.pause_at("2026-12-30T15:00:00Z")
                page.goto(url+"/#/solutions/VAREO",wait_until="domcontentloaded")
                intro=page.get_by_role("region",name="Abertura VCP3 POD")
                intro.wait_for()
                assert intro.get_by_text("Desenvolvido e criado por").is_visible()
                assert intro.get_by_alt_text("Logo Franco Romeu").evaluate("(img)=>img.decode().then(()=>img.naturalWidth>0)")
                intro.get_by_role("button",name="Ir ao aplicativo").click()
                page.clock.resume()
                page.locator(".teamChoices button[data-team=BLUE]").click()
                page.get_by_role("heading",name="Soluções e VSOPs").wait_for()
                page.get_by_label("Sintoma ou VSOP").fill("folhas soltas")
                page.get_by_role("button",name="Buscar soluções e fontes").click()
                page.get_by_text("Páginas soltas / baixa resistência de lombada",exact=True).first.wait_for()
                assert page.locator(".technicalCase").count()>0
                source=page.locator(".technicalSource").first
                source.get_by_text("Conferir trecho original").click()
                source.locator("pre").wait_for()
                assert source.locator("pre").inner_text().strip()
                assert "Pendente de validação local" in source.inner_text()
                source.get_by_text("Abrir fonte e revisão").click()
                page.locator(".docbody details[open]").first.wait_for()
                assert "vigência pendente" in page.locator(".meta").inner_text()
                page.goto(url+"/#/solutions/TITAN")
                page.get_by_label("Código literal da IHM (opcional)").fill("NAO-EXISTE-987")
                page.get_by_role("button",name="Buscar soluções e fontes").click()
                page.get_by_text("Código literal não localizado",exact=False).wait_for()
                assert page.locator(".technicalSource").count()==0
                page.goto(url+"/#/document/D001")
                page.get_by_text("Documento histórico.",exact=False).wait_for()
                page.goto(url+"/#/technical/VAREO")
                page.get_by_text("Pergunta 3 · imagem/fonte ausente").wait_for()
                page.locator("form textarea[name=observation]").fill("Registro de teste — lacuna documental.")
                page.locator("input[name=owner]").fill("Revisor teste")
                page.locator("input[name=author]").fill("Autor teste")
                page.get_by_text("Estou usando um dispositivo autorizado.",exact=False).click()
                page.get_by_role("button",name="Salvar rascunho pendente").click()
                page.get_by_text("Rascunho salvo somente",exact=False).wait_for()
                page.reload()
                page.get_by_text("Histórico local — não homologado").wait_for()
                assert page.locator("details.technicalRecord").filter(has_text="Segurança / perigo").count()==1
                for width in (320,390,1440):
                    page.set_viewport_size({"width":width,"height":844})
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                if os.getenv("VCP3_TECHNICAL_SUPPLEMENT"):
                    page.locator("input[type=file]").first.set_input_files(os.getenv("VCP3_TECHNICAL_SUPPLEMENT"))
                    page.get_by_text("Complemento carregado apenas nesta tela.",exact=False).wait_for()
                    assert page.get_by_role("heading",name="Coletas pendentes (9)").is_visible()
                page.goto(url+"/#/rounds/GEBHARDT/incident")
                page.get_by_role("heading",name="Ronda diária · BLUE").wait_for()
                assert page.locator(".rounds select").first.input_value()=="GEBHARDT"
                # Real catalogue, family filter, draft status, source link and service linkage.
                page.goto(url+"/#/maintenance/VAREO")
                page.get_by_text("13 de 75 rotinas catalogadas",exact=False).wait_for()
                page.get_by_label("Tipo de rotina").select_option("PM")
                page.get_by_label("Buscar rotina ou VSOP").fill("POD-C001")
                item=page.locator(".maintenanceItem")
                assert item.count()==1
                item.get_by_text("Referências e escopo documental").click()
                assert item.get_by_text("SOP-VCP3-024",exact=False).is_visible()
                item.get_by_text("Registrar relato vinculado à rotina").click()
                page.get_by_text("Rotina vinculada: POD-C001",exact=False).wait_for()
                for name,value in {"asset":"QA-TEST","author":"Autor QA","description":"Teste sem intervenção"}.items():
                    page.locator(".rounds form [name="+name+"]").fill(value)
                page.locator("[name=category]").select_option("Inspeção")
                page.locator("[name=risk]").select_option("Nenhum risco relatado")
                page.get_by_role("button",name="Salvar neste aparelho").click()
                page.get_by_text("Registro salvo neste aparelho.",exact=False).wait_for()
                page.goto(url+"/#/rounds/VAREO/incident")
                for _ in range(2):
                    for name,value in {"asset":"QA-TEST","author":"Autor QA","description":"Relato sem código e sem foto"}.items():
                        page.locator(".rounds form [name="+name+"]").fill(value)
                    page.locator("[name=category]").select_option("Atolamento / transporte")
                    page.locator("[name=risk]").select_option("Risco ou dúvida")
                    page.get_by_role("button",name="Salvar neste aparelho").click()
                    page.get_by_text("Registro salvo neste aparelho.",exact=False).wait_for()
                    page.wait_for_function("document.querySelector('[name=asset]').value === ''")
                page.reload()
                page.locator(".rounds section:last-child details").filter(has_text="Erro simples").first.locator("summary").click()
                page.get_by_text("2 relato(s) nesta categoria sem código",exact=False).first.wait_for()
                assert page.locator(".rounds section:last-child details").filter(has_text="Serviço").count()==1
                for width in (320,390,1440):
                    page.set_viewport_size({"width":width,"height":844})
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                assert not errors,errors
                b.close()
        finally:
            server.shutdown()
    print("PASS: intro FR, busca por sintoma, trecho, código desconhecido, histórico, rascunho local, viewport, retorno à família.")

if __name__=="__main__":
    main()
