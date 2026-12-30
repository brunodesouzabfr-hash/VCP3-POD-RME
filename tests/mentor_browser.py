"""Mentor acceptance with a loopback catalogue fixture and synthetic user records."""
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
    items={}
    for singular,plural in dict(document="documents",equipment="equipment",media="media",failure="failures",training="training",component="components",source="external").items():
        col=lib.data[plural]
        items[singular]={v["id"]:v for v in (col.values() if isinstance(col,dict) else col)}
    with tempfile.TemporaryDirectory() as tmp:
        dest=Path(tmp)
        shutil.copytree(ROOT/"dist",dest,dirs_exist_ok=True)
        payload=dict(mode="portable",catalog=dict(lib.overview(),offline=False),items=items,resources={},rows=lib.rows,stop=sorted(STOP),synonyms=[sorted(x) for x in SYN])
        (dest/"snapshot.js").write_text("globalThis.RME_SNAPSHOT = "+json.dumps(payload,ensure_ascii=False).replace("<",r"\u003c")+";",encoding="utf8")
        html=(dest/"index.html").read_text().replace('<script type="module"','<script src="/snapshot.js"></script><script type="module"')
        (dest/"index.html").write_text(html)
        (dest/"private.html").write_text(html.replace("<head>",'<head><meta name="rme-service" content="private-v1">'))
        sw=(dest/"sw.js").read_text().replace("const URLS=[",'const URLS=["/snapshot.js",')
        (dest/"sw.js").write_text(sw)
        server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=tmp))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}"
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
                context=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",accept_downloads=True)
                page=context.new_page()
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.set_default_timeout(12000)
                def open_route(route):
                    page.goto(url+route)
                    page.locator(".mentor").wait_for()
                page.goto(url+"/#/mentor/VAREO/playbooks:POD-C001")
                page.locator("button[data-team=BLUE]").click()
                page.get_by_text("PB-POD-C001",exact=False).first.wait_for()
                assert "13 de 75" in page.locator(".mentor").inner_text()
                assert page.locator(".mentorDetail .technicalSource").count()>0
                page.get_by_role("button",name="Guiado").click()
                page.get_by_role("button",name="Próxima etapa").click()
                page.get_by_text("Etapa de consulta 2 de 3").wait_for()
                page.get_by_role("button",name="Estudo").click()
                page.get_by_text("Ponto-chave (TWI)").wait_for()
                card=page.locator(".mentorDetail .technicalSource").first
                card.get_by_text("Conferir trecho original").click()
                card.locator("pre").wait_for()
                page.get_by_text("Capturar lição vinculada").click()
                page.locator(".mentorConsent input").check()
                assert page.get_by_label("Playbook relacionado (opcional)").input_value()=="PB-POD-C001"
                assert not page.locator('select option[value="D001"]').count()
                page.get_by_label("Documento relacionado (opcional)").select_option("D002")
                form=page.locator(".mentor form")
                for name,value in {"asset":"QA-001","author":"Autor de teste","title":"Lição sintética","symptom":"Sintoma observado","evidence":"Ainda não comprovada","hypothesis":"Hipótese em análise"}.items():
                    form.locator("[name="+name+"]").fill(value)
                form.locator("input[name=photo]").set_input_files(ROOT/"dist/icon-192.png")
                page.get_by_role("button",name="Salvar rascunho pendente").click()
                page.get_by_text("Rascunho salvo neste navegador.",exact=False).wait_for()
                page.locator(".mentor details summary").filter(has_text="Lição sintética").click()
                with page.expect_download() as dl:
                    page.get_by_role("button",name="Exportar rascunho com referência / foto").click()
                output=json.loads(dl.value.path().read_text())
                assert output["state"]=="PENDENTE" and output["relatedPlaybook"]=="PB-POD-C001"
                assert output["source"]["id"]=="D002" and output["attachment"]["content"].startswith("data:image/png")
                page.wait_for_function("!!navigator.serviceWorker.controller")
                context.set_offline(True)
                page.reload()
                page.locator(".mentorConsent input").check()
                page.locator(".mentor details summary").filter(has_text="Lição sintética").wait_for()
                context.set_offline(False)
                open_route("/#/mentor/VAREO/triage")
                page.get_by_label("Tag do ativo").fill("QA-001")
                page.get_by_role("button",name="Não sei",exact=True).click()
                page.get_by_text("Não prossiga com intervenção.",exact=False).wait_for()
                assert not page.get_by_label("Sintoma catalogado").count()
                page.get_by_role("button",name="Nenhum risco relatado").click()
                page.get_by_label("Como o sintoma se apresenta?").select_option("Intermitente")
                page.get_by_label("Código literal (opcional)").fill("QA-DESCONHECIDO")
                page.get_by_text("Nenhuma hipótese literal compatível.",exact=False).wait_for()
                page.get_by_label("Código literal (opcional)").fill("")
                symptom=next(x for x in payload["catalog"]["failures"] if x["asset_familia"]=="VAREO")
                page.get_by_label("Sintoma catalogado").select_option(symptom["id"])
                page.get_by_text("Hipótese · "+symptom["id"],exact=True).wait_for()
                open_route("/#/mentor/VAREO/baseline")
                page.locator(".mentorConsent input").check()
                form=page.locator(".mentor form")
                for name,value in {"asset":"QA-001","author":"Autor QA","parameter":"Leitura sintética","value":"valor teste","unit":"unidade teste","context":"Condição de teste, sem parâmetro real"}.items():
                    form.locator("[name="+name+"]").fill(value)
                page.get_by_role("button",name="Salvar rascunho pendente").click()
                page.get_by_text("Rascunho salvo neste navegador.",exact=False).wait_for()
                open_route("/#/mentor/VAREO/journey")
                page.locator(".mentorConsent input").check()
                form=page.locator(".mentor form")
                for name,value in {"asset":"QA-001","author":"QA","period":"Período teste","pending":"Pendência para revisão"}.items():
                    form.locator("[name="+name+"]").fill(value)
                page.get_by_role("button",name="Salvar rascunho pendente").click()
                page.get_by_text("Rascunho salvo neste navegador.",exact=False).wait_for()
                open_route("/#/mentor/VAREO/analytics")
                page.get_by_role("button",name="Carregar diário local autorizado").click()
                page.get_by_text("Nenhum desvio no filtro.").wait_for()
                page.goto(url+"/#/rounds/VAREO/incident")
                for _ in range(2):
                    form=page.locator(".rounds form")
                    for k,v in {"asset":"QA-001","author":"QA","description":"Desvio sintético sem código"}.items():
                        form.locator("[name="+k+"]").fill(v)
                    form.locator("[name=category]").select_option("Atolamento / transporte")
                    form.locator("[name=risk]").select_option("Risco ou dúvida")
                    page.get_by_role("button",name="Salvar neste aparelho").click()
                    page.wait_for_function("document.querySelector('.rounds form [name=asset]').value === ''")
                open_route("/#/mentor/VAREO/analytics")
                page.get_by_role("button",name="Carregar diário local autorizado").click()
                page.get_by_text("2 relatos · 2 desvios relatados",exact=False).wait_for()
                page.get_by_text("Atolamento / transporte · 2",exact=True).wait_for()
                page.get_by_text("QA-001 / Atolamento / transporte (sem código) · 2 relatos",exact=False).wait_for()
                page.get_by_label("Equipe").select_option("RED")
                page.get_by_text("Nenhum desvio no filtro.").wait_for()
                for width in (320,390,1440):
                    page.set_viewport_size({"width":width,"height":844})
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                assert not errors,errors
                # The private pilot cannot read or store local mentor drafts.
                private=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce").new_page()
                private.goto(url+"/private.html#/mentor/VAREO/lesson")
                private.locator("button[data-team=RED]").click()
                private.get_by_text("No piloto autenticado",exact=False).wait_for()
                assert private.locator(".mentorConsent").count()==0 and private.locator(".mentor form").count()==0
                browser.close()
        finally:
            server.shutdown()
    print("PASS mentor: catálogo, fonte, TWI, triagem, rascunhos, foto/exportação, offline, análises vazias e grupos repetidos com filtros, isolamento piloto, viewports.")
if __name__=="__main__":
    main()
