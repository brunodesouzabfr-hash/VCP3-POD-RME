"""Smoke and privacy checks for the real static distribution."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import os,shutil

root=Path(__file__).resolve().parents[1]/'site'
class Silent(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Silent,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox'])
    ctx=browser.new_context(viewport=dict(width=360,height=640),reduced_motion="reduce")
    p=ctx.new_page()
    p.set_default_timeout(10000)
    writes=[]
    p.on("request",lambda r:writes.append(r.url) if r.method!="GET" else None)
    p.goto(url+'/#/rounds')
    p.locator('.shiftGate input').check()
    assert p.locator('.app').get_attribute('inert') is not None
    p.locator('button[data-team=BLUE]').click()
    assert p.locator('.topbar').get_attribute('data-team')=='BLUE'
    p.locator('.teamBtn').click()
    p.locator('button[data-team=RED]').click()
    assert p.locator('.topbar').get_attribute('data-team')=='RED'
    p.wait_for_function('!!navigator.serviceWorker.controller')
    ctx.set_offline(True)
    p.reload()
    p.locator('.rounds select').wait_for()
    assert p.locator('.rounds select option').count()==18
    image={'name':'sample.png','mimeType':'image/png','buffer':(root/'icon-192.png').read_bytes()}
    for n,asset in enumerate(['QA1','QA1','QA2']):
        if n==0:
            for i in range(3):
                p.locator('input[name=point%d]'%i).nth(2 if i==0 else 0).check()
        elif n==1:
            p.get_by_text('Novo erro',exact=True).click()
        if n:
            p.locator('[name=category]').select_option("Alarme / IHM")
            p.locator('[name=risk]').select_option("Risco ou dúvida")
        for k,v in dict(asset=asset,source="QA",author="test",code="test",correction="teste").items():
            p.locator('[name='+k+']').fill(v)
        assert p.locator('textarea[name=description]').evaluate('e=>e.required')
        p.locator("textarea[name=description]").click()
        p.locator('textarea[name=description]').fill('falha relatada')
        for k in ['before','after']:
            p.locator('[name='+k+']').set_input_files(image)
        p.get_by_text('Salvar neste aparelho',exact=True).click()
        p.locator('.rounds section:last-child details').nth(n).wait_for()
    p.reload()
    p.locator('.rounds summary').nth(1).click()
    p.locator('details[open]').get_by_text('2 relato(s)',exact=False).wait_for()
    assert p.locator('.rounds details[open] img').count()==2
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    with p.expect_download() as dl:
        p.locator('details[open]').get_by_text('Exportar JSON com fotos').click()
    import json
    doc=json.loads(dl.value.path().read_text())
    assert doc['team']=='RED' and doc['asset']=='QA1' and doc['after'][0].startswith('data:image/png')
    assert p.locator(".rounds details b").all_text_contents()[0].startswith("1 relato")
    p.locator("textarea[name=description]").fill("OK")
    assert p.locator("textarea[name=description]").input_value()=="OK"
    assert not writes
    ctx.set_offline(False)
    p=ctx.new_page()
    p.goto(url)
    p.locator('.shiftGate').wait_for()
    assert p.locator('.shiftGate ol').count()==0
    p.get_by_text('Rever guia de chegada').click()
    assert p.locator('.shiftGate ol').count()==1
    print('PASS gate, skip, team change, offline, NOK, attachments, counts, export')
    browser.close()
