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
    for source in [(root/'index.html').as_uri(),url]:
        p=browser.new_page(viewport={'width':360,'height':640})
        p.set_default_timeout(7000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(str(r.status)) if r.status>=400 else None)
        p.goto(source)
        p.locator(".teamChoices button[data-team=BLUE]").click()
        p.locator('.rmeStartup').wait_for(state='hidden')
        assert p.locator(".menuToggle,.sidebar").count()==0
        assert p.locator(".topLogo").bounding_box()["height"]>=48
        assert p.locator(".guideNav a:visible").count()==4
        p.goto(source + ("#/library" if source.startswith("file:") else "/#/library"))
        assert p.locator('.chooser img').count()==8
        assert p.locator('.guideNav a').all_inner_texts()==['Início','Busca','Escanear','Mais']
        for w,h in [(360,640),(390,844),(1440,960)]:
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_timeout(350)
            print(w,p.evaluate("document.documentElement.scrollWidth"))
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if w<650:
                assert p.evaluate("document.querySelector('.quick').getBoundingClientRect().bottom<=document.querySelector('.guideNav').getBoundingClientRect().top")
        p.wait_for_function("[...document.querySelectorAll('.chooser img')].every(i=>i.naturalWidth)")
        p.locator('.chooser a').first.click()
        p.locator('.spec img').wait_for()
        p.goto(source + ('#/field' if source.startswith('file:') else '/#/field'))
        p.locator(".fieldGrid nav button").nth(20).wait_for()
        assert p.locator('.fieldGrid nav button').count()==21
        p.locator('.pan button').last.click()
        assert p.locator('.pointRow').last.get_attribute('aria-pressed')=='true'
        for i in [19,20]:
            p.locator('.fieldGrid nav button').nth(i).click()
            p.wait_for_function("document.querySelector('video')?.duration>0")
        p.goto(source + ('#/backlog' if source.startswith('file:') else '/#/backlog'))
        p.locator('main input').first.fill('VIS-08')
        assert p.locator('main .sheet > details').count()==1
        p.goto(source + ('#/library' if source.startswith('file:') else '/#/library'))
        p.locator('.find input').fill('VSOP-024')
        p.locator('.find button').click()
        p.locator('main a.row').first.click()
        p.locator('a[download]').wait_for()
        if source == url:
            p.wait_for_function("!!navigator.serviceWorker.controller")
            p.wait_for_function("[...document.querySelectorAll('main img')].some(i=>i.naturalWidth)")
            p.context.set_offline(True)
            p.goto(url+'/#/library')
            p.reload(wait_until="domcontentloaded")
            p.locator('.rmeStartup').wait_for(state='hidden')
            p.wait_for_function("document.querySelectorAll('.chooser img').length===8 && [...document.querySelectorAll('.chooser img')].every(i=>i.naturalWidth>0)")
            p.locator('.find input').fill('VSOP-024')
            p.locator('.find button').click()
            p.locator('main a.row').first.click()
            p.locator('a[download]').wait_for()
            print('OK offline: 8 capas e consulta',flush=True)
        assert not errors,errors
        print('OK',source.split(':')[0],flush=True)
        p.close()
    browser.close()
server.shutdown()
