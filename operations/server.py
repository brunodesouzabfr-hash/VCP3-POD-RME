"""Private deployment. Bind to loopback behind the organization's HTTPS gateway."""
import json
import sqlite3
from pathlib import Path
from starlette.applications import Starlette
from starlette.concurrency import run_in_threadpool
from starlette.requests import ClientDisconnect
from starlette.responses import HTMLResponse, JSONResponse
from starlette.routing import Route, Mount
from starlette.staticfiles import StaticFiles
from .store import Rejected, require
from .mentor import MentorRepository

SITE=Path(__file__).resolve().parents[1]/"site"
MAX_BYTES=49_000_000
HEADERS={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","Vary":"Authorization"}

def make_app(store):
    mentor=MentorRepository(store)
    html=(SITE/"index.html").read_text(encoding="utf8")
    if "<head>" not in html:
        raise RuntimeError("Shell inválido")
    html=html.replace("<head>",'<head><meta name="rme-service" content="private-v1">',1)
    async def index(_):
        return HTMLResponse(html,headers={"Cache-Control":"no-cache"})

    async def journal(req):
        try:
            require(req.headers.get("sec-fetch-site","same-origin")=="same-origin",403)
            auth=req.headers.get("authorization","")
            require(auth.startswith("Bearer "),401)
            token=auth[7:]
            action=req.path_params["action"]
            if req.method=="GET" and action=="me":
                result=await run_in_threadpool(store.who,token)
            elif req.method=="GET" and action=="reports":
                result=await run_in_threadpool(store.history,token,req.query_params.get("machine"),
                                              int(req.query_params.get("before",2**63-1)))
            elif req.method=="GET" and action=="detail":
                result=await run_in_threadpool(store.detail,token,req.query_params.get("id"))
            elif req.method=="POST" and action=="reports":
                await run_in_threadpool(store.who,token,True)
                require(req.headers.get("content-type")=="application/json",415)
                require(0<int(req.headers.get("content-length","0"))<=MAX_BYTES,413)
                data=bytearray()
                async for part in req.stream():
                    require(len(data)+len(part)<=MAX_BYTES,413)
                    data.extend(part)
                def persist():
                    return store.save(token,json.loads(data))
                result=await run_in_threadpool(persist)
            else:
                raise Rejected(404)
            return JSONResponse(result,headers=HEADERS)
        except Rejected as exc:
            status=exc.status
        except (ValueError,TypeError,OverflowError,RecursionError,ClientDisconnect):
            status=422
        except (sqlite3.Error,OSError):
            status=503
        return JSONResponse({"status":status},status_code=status,headers=HEADERS)

    async def mentor_api(req):
        try:
            require(req.headers.get("sec-fetch-site","same-origin")=="same-origin",403)
            auth=req.headers.get("authorization","")
            require(auth.startswith("Bearer "),401)
            token=auth[7:]
            action=req.path_params["action"]
            q=req.query_params
            if req.method=="GET":
                if action=="scopes":
                    result=await run_in_threadpool(mentor.scopes,token)
                elif action=="records":
                    result=await run_in_threadpool(mentor.list,token,q.get("family"),q.get("asset"),q.get("kind"),int(q.get("before",2**63-1)))
                elif action=="detail":
                    result=await run_in_threadpool(mentor.detail,token,q.get("id"))
                elif action=="preview":
                    result=await run_in_threadpool(mentor.preview,token,q.get("id"),q.get("through"))
                else:
                    raise Rejected(404)
            elif req.method=="POST" and action in ("records","events"):
                await run_in_threadpool(store.who,token,True)
                require(req.headers.get("content-type")=="application/json",415)
                limit=8_500_000 if action=="records" else 20_000
                require(0<int(req.headers.get("content-length","0"))<=limit,413)
                data=bytearray()
                async for part in req.stream():
                    require(len(data)+len(part)<=limit,413)
                    data.extend(part)
                result=await run_in_threadpool(mentor.save if action=="records" else mentor.event,token,json.loads(data))
            else:
                raise Rejected(404)
            return JSONResponse(result,headers=HEADERS)
        except Rejected as exc:
            status=exc.status
        except (ValueError,TypeError,OverflowError,RecursionError,ClientDisconnect):
            status=422
        except (sqlite3.Error,OSError):
            status=503
        return JSONResponse({"status":status},status_code=status,headers=HEADERS)

    return Starlette(routes=[Route("/",index),Route("/index.html",index),
        Route("/rme/v1/mentor/{action}",mentor_api,methods=["GET","POST"]),
        Route("/rme/v1/{action}",journal,methods=["GET","POST"]),
        Mount("/",app=StaticFiles(directory=SITE))])
