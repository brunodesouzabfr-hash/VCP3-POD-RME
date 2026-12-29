"""Serve only the prepared site on this device."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import webbrowser

def serve():
    root=Path(__file__).resolve().parents[1]/'site'
    class Local(SimpleHTTPRequestHandler):
        def log_message(self,*args):
            pass
        def list_directory(self,path):
            self.send_error(403)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Local,directory=str(root))) as server:
        url=f'http://127.0.0.1:{server.server_port}/'
        print(url,flush=True)
        webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__=='__main__':
    serve()
