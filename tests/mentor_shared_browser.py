"""Private Mentor browser/API acceptance in loopback only, no corporate evidence."""
import json
import os
import shutil
import socket
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from time import sleep
from playwright.sync_api import sync_playwright
import uvicorn

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from api.library import Library, STOP, SYN
from operations.store import Store
from operations.mentor import MentorRepository
import operations.server as server_module

def fixture(dest):
    lib=Library(ROOT/"acervo/catalog.json")
    items={}
    for singular,plural in dict(document="documents",equipment="equipment",media="media",failure="failures",training="training",component="components",source="external").items():
        col=lib.data[plural];items[singular]={v["id"]:v for v in (col.values() if isinstance(col,dict) else col)}
    shutil.copytree(ROOT/"dist",dest)
    payload=dict(mode="portable",catalog=dict(lib.overview(),offline=False),items=items,resources={},rows=lib.rows,stop=sorted(STOP),synonyms=[sorted(s) for s in SYN])
    (dest/"snapshot.js").write_text("globalThis.RME_SNAPSHOT = "+json.dumps(payload,ensure_ascii=False).replace("<",r"\u003c")+";")
    (dest/"index.html").write_text((dest/"index.html").read_text().replace('<script type="module"','<script src="/snapshot.js"></script><script type="module"'))
    (dest/"sw.js").write_text((dest/"sw.js").read_text().replace("const URLS=[",'const URLS=["/snapshot.js",'))
    return lib

def main():
    with TemporaryDirectory() as folder,socket.socket() as sock:
        dest=Path(folder)/"site"
        lib=fixture(dest)
        server_module.SITE=dest
        db=Store(Path(folder)/"journal.db")
        repo=MentorRepository(db)
        tokens={name:db.issue(name,role,12) for name,role in (("ana","tecnico"),("beto","tecnico"),("carla","tecnico"),("leo","consulta"),("sem","tecnico"))}
        repo.grant("ana","VAREO","QA-1",True,True,True)
        repo.grant("beto","VAREO","QA-1",False,True,False)
        repo.grant("carla","VAREO","QA-1",False,False,True)
        repo.grant("leo","VAREO","QA-2")
        sock.bind(("127.0.0.1",0))
        url="http://127.0.0.1:"+str(sock.getsockname()[1])
        server=uvicorn.Server(uvicorn.Config(server_module.make_app(db),log_level="error",access_log=False))
        thread=Thread(target=lambda:server.run(sockets=[sock]),daemon=True)
        thread.start()
        for _ in range(100):
            if server.started:break
            sleep(.05)
        assert server.started
        try:
            with sync_playwright() as pw:
                b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
                errors=[]
                def session(name,team):
                    ctx=b.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
                    p=ctx.new_page();p.set_default_timeout(15000);p.on("pageerror",lambda e:errors.append(str(e)))
                    p.goto(url+"/#/mentor/VAREO/shared")
                    p.locator("button[data-team="+team+"]").click()
                    p.locator("input[name=mentorAccess]").fill(tokens[name])
                    p.get_by_role("button",name="Acessar curadoria").click()
                    p.get_by_role("heading",name="Curadoria compartilhada").wait_for()
                    return ctx,p
                a,p=session("ana","BLUE")
                # API authentication, same-origin guard and no response cache.
                assert a.request.get(url+"/rme/v1/mentor/scopes").status==401
                auth={"Authorization":"Bearer "+tokens["ana"]}
                response=a.request.get(url+"/rme/v1/mentor/scopes",headers=auth)
                assert response.ok and response.headers["cache-control"]=="private, no-store"
                assert a.request.get(url+"/rme/v1/mentor/scopes",headers={**auth,"sec-fetch-site":"cross-site"}).status==403
                form=p.locator(".mentor form")
                form.locator("[name=period]").fill("Turno QA")
                form.locator("[name=pending]").fill("Pendência sintética para comunicação")
                form.locator("[name=photo]").set_input_files(dest/"icon-192.png")
                p.get_by_role("button",name="Enviar para revisão").click()
                p.get_by_text("Registro compartilhado e recebido pelo servidor.",exact=False).wait_for()
                p.locator("summary").filter(has_text="Turno QA").wait_for()
                p.locator("summary").filter(has_text="Turno QA").click()
                assert p.get_by_role("button",name="Registrar revisão").count()==0
                stored=repo.list(tokens["ana"],"VAREO","QA-1","handover")["items"][0]
                hidden=a.request.get(url+"/rme/v1/mentor/detail?id="+stored["id"],headers={"Authorization":"Bearer "+tokens["leo"]})
                assert hidden.status==404
                rev,pr=session("beto","RED")
                pr.locator("summary").filter(has_text="Turno QA").click()
                pr.get_by_role("button",name="Consultar foto autorizada").click()
                pr.locator(".mentorSharedPhoto").wait_for()
                assert pr.locator(".mentorSharedPhoto").evaluate("(e)=>e.complete && e.naturalWidth===192")
                pr.get_by_label("Justificativa da curadoria",exact=False).fill("Revisão sintética; nenhum aceite operacional.")
                pr.get_by_role("button",name="Registrar revisão").click()
                pr.locator("summary").filter(has_text="Revisado como registro").wait_for()
                rec,pc=session("carla","RED")
                pc.locator("summary").filter(has_text="Turno QA").click()
                pc.get_by_label("Observação de recebimento").fill("Recebida a comunicação de teste; não resolvida.")
                pc.get_by_role("button",name="Confirmar recebimento").click()
                pc.locator("summary").filter(has_text="Recebimento registrado").click()
                pc.get_by_text("Confirma recebimento da comunicação",exact=False).wait_for()
                # Reviewed planning proposal, not OS. Calendar uses institutional source identity only.
                p.get_by_label("Módulo compartilhado").select_option("plan")
                p.get_by_label("Documento relacionado (obrigatório)").select_option("D002")
                p.get_by_label("Playbook relacionado (obrigatório)").select_option("PB-POD-C001")
                form=p.locator(".mentor form")
                for k,v in dict(title="Plano QA",cadence="MONTH",anchor="2026-01-31",rationale="Fonte teste sem frequência real",authority="Curadoria de teste",criteria="Não homologado",competence="Pendente",safety="Sem execução").items():
                    field=form.locator("[name="+k+"]")
                    if k=="cadence": field.select_option(v)
                    else: field.fill(v)
                p.get_by_role("button",name="Enviar para revisão").click()
                p.locator("summary").filter(has_text="Plano QA").wait_for()
                pr.get_by_label("Módulo compartilhado").select_option("plan")
                pr.locator("summary").filter(has_text="Plano QA").click()
                assert pr.get_by_role("button",name="Calcular propostas de vencimento").count()==0
                pr.get_by_label("Justificativa da curadoria",exact=False).fill("Revisão de proposta sintética.")
                pr.get_by_role("button",name="Registrar revisão").click()
                pr.locator("summary").filter(has_text="Plano QA").click()
                pr.get_by_label("Até a data").fill("2026-03-31")
                pr.get_by_role("button",name="Calcular propostas de vencimento").click()
                pr.get_by_text("3 datas propostas",exact=False).wait_for()
                assert pr.get_by_text("2026-02-28 · Pendente").is_visible()
                for width in (320,390,1440):
                    pr.set_viewport_size({"width":width,"height":844})
                    assert pr.evaluate("document.documentElement.scrollWidth<=innerWidth")
                assert pr.evaluate("caches.keys().then(async ks=>{for(const k of ks){for(const req of await(await caches.open(k)).keys())if(req.url.includes('/rme/'))return false}return true})")
                assert pr.evaluate("indexedDB.databases().then(ds=>!ds.some(d=>d.name==='vcp3-mentor-v1'))")
                assert tokens["beto"] not in pr.evaluate("JSON.stringify(localStorage)+JSON.stringify(sessionStorage)")
                # Network loss removes private data; revoked scope cannot refresh.
                rec.set_offline(True)
                pc.locator("input[name=mentorAccess]").wait_for()
                assert pc.locator("summary").filter(has_text="Turno QA").count()==0
                repo.revoke("beto","VAREO","QA-1")
                pr.get_by_role("button",name="Atualizar registros").click()
                pr.locator("input[name=mentorAccess]").wait_for()
                assert pr.locator("summary").filter(has_text="Plano QA").count()==0
                _,np=session("sem","BLUE")
                np.get_by_text("Nenhum ativo concedido",exact=False).wait_for()
                assert not np.get_by_role("button",name="Enviar para revisão").count()
                assert not errors,errors
                b.close()
        finally:
            server.should_exit=True;thread.join(5)
    print("PASS Mentor privado: chave + tag, envio, foto, revisão independente, recebimento, planner, revogação, sem cache/IDB, offline seguro, viewports.")

if __name__=="__main__":
    main()
