"""Guided flows in a loopback fixture; never upload or claim real field validation."""
import os, shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
from mentor_shared_browser import fixture

def main():
    with TemporaryDirectory() as tmp:
        dest=Path(tmp)/"site"
        fixture(dest)
        class Quiet(SimpleHTTPRequestHandler):
            def log_message(self,*args): pass
        server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=dest))
        Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}/"
        try:
            with sync_playwright() as pw:
                b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
                p=b.new_page(viewport={"width":390,"height":844},reduced_motion="reduce")
                p.set_default_timeout(10000)
                errors=[]; p.on("pageerror",lambda e:errors.append(str(e)))
                def click(name,exact=True): p.get_by_role("button",name=name,exact=exact).click()
                p.goto(url);p.locator("button[data-team=BLUE]").click()
                p.get_by_role("heading",name="O que você precisa fazer?").wait_for()
                assert p.locator(".guideNav a").all_inner_texts()==["Início","Busca","Escanear","Mais"]
                for w,h in [(320,640),(360,640),(390,844),(1440,960)]:
                    p.set_viewport_size({"width":w,"height":h})
                    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
                    assert p.locator(".guideNav a").first.bounding_box()["height"]>=48
                p.set_viewport_size({"width":390,"height":844})
                click("Fazer a ronda",False);click("Vareo PRO",False)
                click("Não");click("Sim");p.get_by_role("alert").filter(has_text="Risco, desvio").wait_for();click("Não sei")
                p.get_by_label("Tag da unidade").fill("QA-1")
                p.get_by_label("Responsável").fill("QA sintético")
                click("Continuar");click("Revisar respostas");click("Salvar neste aparelho")
                p.get_by_role("heading",name="Registro salvo neste aparelho").wait_for()
                p.goto(url+"#/guide/VAREO/round");click("Não");click("Não");click("Não")
                click("Reusar QA-1",False);click("Revisar respostas");click("Salvar neste aparelho")
                p.get_by_role("heading",name="Registro salvo neste aparelho").wait_for()
                p.goto(url+"#/guide/VAREO/fault");click("Risco ou dúvida")
                p.get_by_role("heading",name="Interrompa a consulta de intervenção").wait_for()
                assert p.locator(".technicalSource").count()==0
                click("Registrar risco / dúvida");click("Proteção / segurança");click("Risco ou dúvida")
                click("Pendente de investigação");click("Reusar QA-1",False)
                p.get_by_label("Descrição do relato").fill("Risco sintético — teste")
                click("Revisar relato");click("Salvar neste aparelho")
                p.get_by_role("heading",name="Registro salvo neste aparelho").wait_for()
                p.goto(url+"#/home");p.get_by_role("heading",name="O que você precisa fazer?").wait_for();p.goto(url+"#/guide/VAREO/fault");click("Nenhum risco relatado")
                p.locator(".guideFault button").first.click()
                p.get_by_text("Hipótese · não confirmada",exact=True).wait_for()
                click("Consultar VSOP relacionado")
                assert p.locator(".technicalSource").count() or p.get_by_text("Fonte específica ausente.",exact=False).count()
                p.goto(url+"#/guide/VAREO/service")
                p.locator(".guideChoices button").first.click()
                p.get_by_text("Proposta · validação pendente",exact=True).wait_for()
                click("Registrar serviço relatado")
                click("Inspeção");click("Nenhum risco relatado");click("Pendente de investigação")
                click("Reusar QA-1",False);click("Revisar relato");click("Salvar neste aparelho")
                p.get_by_role("heading",name="Registro salvo neste aparelho").wait_for()
                p.goto(url+"#/rounds/VAREO")
                p.get_by_text("QA-1",exact=False).first.wait_for()
                assert p.locator("details").filter(has_text="QA-1").count()>=4
                p.goto(url+"#/guide/VAREO/handover")
                click("Pendência a comunicar")
                p.get_by_label("Descrição",exact=False).fill("Passagem sintética de teste")
                click("Continuar")
                p.get_by_label("Tag da unidade").fill("QA-1");p.get_by_label("Responsável").fill("QA sintético")
                click("Revisar comunicação");click("Salvar rascunho")
                p.get_by_role("heading",name="Comunicação salva neste aparelho").wait_for()
                p.goto(url+"#/scan");p.get_by_label("Código do ativo ou família").fill("URL:INVALID")
                click("Localizar cadastro");p.get_by_text("Identificação ausente ou ambígua.",exact=False).wait_for()
                p.get_by_label("Equipamento",exact=True).select_option("VAREO")
                p.get_by_role("heading",name="Confira: Vareo PRO").wait_for()
                p.get_by_role("link",name="Iniciar guia desta família").click()
                p.get_by_role("heading",name="O que você precisa fazer?").wait_for()
                p.goto(url+"#/training/TR02-001")
                for _ in range(3):click("Continuar")
                click("A conclusão da trilha")
                p.get_by_text("Revise os critérios de segurança.",exact=False).wait_for()
                click("O procedimento vigente, o modelo aplicável e a autorização local")
                p.get_by_text("Correto.",exact=False).wait_for()
                assert not errors,errors
                b.close()
                print("PASS: 4 destinos, 4 viewports, ronda/risco/serviço/handover persistidos, identidade reutilizada, consulta e câmera opcional, treinamento guiado")
        finally: server.shutdown()
if __name__=="__main__":main()
