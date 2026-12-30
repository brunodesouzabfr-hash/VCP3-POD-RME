"""Offline capture and delivery between two isolated clients on a loopback-only server."""
import os
from pathlib import Path
import socket
import sys
from tempfile import TemporaryDirectory
from threading import Thread
from time import sleep
import uvicorn
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from operations.store import Store
from operations.server import make_app, SITE

def launch(ctx,team,token):
    p=ctx.new_page()
    p.set_default_timeout(12000)
    p.on("pageerror",lambda e:print("page error",e))
    p.goto(url+"/#/rounds")
    p.locator(f'button[data-team={team}]').click()
    p.locator("input[name=access]").fill(token)
    p.get_by_text("Acessar equipe").click()
    p.locator(".teamHistory").wait_for()
    p.wait_for_function("!!navigator.serviceWorker.controller")
    return p

with TemporaryDirectory() as folder,socket.socket() as sock:
    db=Store(Path(folder)/"journal.db")
    tech=db.issue("ana","tecnico",12)
    read=db.issue("leo","consulta",12)
    sock.bind(("127.0.0.1",0))
    url="http://127.0.0.1:"+str(sock.getsockname()[1])
    server=uvicorn.Server(uvicorn.Config(make_app(db),log_level="error"))
    thread=Thread(target=lambda:server.run(sockets=[sock]),daemon=True)
    thread.start()
    for _ in range(100):
        if server.started:break
        sleep(0.05)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--no-sandbox"])
        a=b.new_context(viewport=dict(width=360,height=740),reduced_motion="reduce")
        r=b.new_context(viewport=dict(width=390,height=844),reduced_motion="reduce")
        assert a.request.get(url+"/rme/v1/reports?machine=VAREO").status==401
        p=launch(a,"BLUE",tech)
        viewer=launch(r,"RED",read)
        assert not viewer.locator("[name=asset]").count()
        assert p.locator("[name=author]").input_value()=="ana"
        assert p.locator("[name=author]").get_attribute("readonly") is not None
        a.set_offline(True)
        p.get_by_text("Novo erro",exact=True).click()
        p.locator('[name=category]').select_option("Alarme / IHM")
        p.locator('[name=risk]').select_option("Risco ou dúvida")
        for k,v in dict(asset="QA-01",source="origem QA",code="QA",description="evidência de teste",correction="resultado de teste").items():
            p.locator("form [name="+k+"]").fill(v)
        for k in ("before","after"):
            p.locator("input[name="+k+"]").set_input_files(SITE/"icon-192.png")
        p.get_by_text("Salvar e sincronizar").click()
        p.locator(".cloudBar").get_by_text("1 na fila",exact=False).wait_for()
        assert not db.history(read,"VAREO",999)["items"]
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
        p.screenshot(path=str(Path(folder)/"offline.png"))
        a.set_offline(False)
        p.locator(".teamHistory summary").wait_for()
        p.locator(".cloudBar").get_by_text("0 na fila",exact=False).wait_for()
        viewer.get_by_text("Sincronizar",exact=True).click()
        viewer.locator(".teamHistory summary").click()
        viewer.get_by_text("Ver fotos (2)").click()
        viewer.wait_for_function("document.querySelectorAll('.teamHistory img').length===2 && [...document.querySelectorAll('.teamHistory img')].every(x=>x.naturalWidth===192)")
        assert viewer.get_by_text("evidência de teste").is_visible()
        assert viewer.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert viewer.evaluate("caches.keys().then(async ks=>{for(const k of ks){for(const req of await(await caches.open(k)).keys())if(req.url.includes('/rme/'))return false}return true})")
        db.revoke("leo")
        viewer.get_by_text("Sincronizar",exact=True).click()
        viewer.locator("input[name=access]").wait_for()
        assert not viewer.locator(".teamHistory").count()
        assert len(db.history(tech,"VAREO",999)["items"])==1
        # Persist another report offline, close the page, rotate its owner's token.
        a.set_offline(True)
        p.locator('[name=category]').select_option("Outro / não identificado")
        p.locator('[name=risk]').select_option("Risco ou dúvida")
        for k,v in dict(asset="QA-02",source="origem QA",description="teste de reentrada").items():
            p.locator("form [name="+k+"]").fill(v)
        p.get_by_text("Salvar e sincronizar").click()
        p.locator(".cloudBar").get_by_text("1 na fila",exact=False).wait_for()
        p.close()
        a.set_offline(False)
        next_tech=db.issue("joao","tecnico",12)
        other=launch(a,"RED",next_tech)
        other.locator(".cloudBar").get_by_text("0 na fila",exact=False).wait_for()
        assert len(db.history(tech,"VAREO",999)["items"])==1
        other.close()
        replacement=db.issue("ana","tecnico",12)
        resumed=launch(a,"BLUE",replacement)
        resumed.locator(".teamHistory summary").filter(has_text="QA-02").wait_for()
        assert db.history(replacement,"VAREO",999)["items"][0]["author"]=="ana"
        print("PASS separate queues, re-entry after token rotation")
        b.close()
    server.should_exit=True
    thread.join(5)
    print("PASS BLUE -> offline -> queue -> RED, two images, no API cache, reader revocation")
