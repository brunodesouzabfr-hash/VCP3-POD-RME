"""Single-host, transactional storage for one VCP3 pilot deployment."""
import base64
import hashlib
import io
import json
import os
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path
from uuid import UUID, uuid4
from PIL import Image

MACHINES = {"VAREO", "TITAN", "INFINITRIM", "KOMFI", "CANON", "SMIPACK", "ROBATECH", "ESTA", "NBD", "DESTACKER", "STACKER", "GEBHARDT", "AGUIA", "BUILDING", "HUNKELER", "MOTOR", "MM_PAINEL"}
SERVICE_CATEGORIES = {"Inspeção","Limpeza","Lubrificação","Ajuste / calibração","Troca de peça","Preventiva","Corretiva","Comissionamento / setup","Outro"}
ERROR_CATEGORIES = {"Atolamento / transporte","Alarme / IHM","Qualidade do produto","Ruído / vibração","Vazamento","Temperatura / ventilação","Pressão / vácuo","Sensor / detecção","Energia / comunicação","Proteção / segurança","Outro / não identificado"}
RISKS = ("Risco ou dúvida","Nenhum risco relatado")
OUTCOMES = ("Pendente de investigação","Correção relatada — validação pendente","Escalonado — revisão pendente")
ROLES = ("tecnico", "consulta")
def candidate_family(candidate):
    # The approved repository catalog is authoritative only for the proposal's identity.
    # A matching ID is not evidence of current operational authorization.
    try:
        path=Path(__file__).resolve().parents[1]/"acervo"/"catalog.json"
        checks=json.loads(path.read_text(encoding="utf-8")).get("checks",[])
        return next((c["asset_familia"] for c in checks if c["id"]==candidate),None)
    except (OSError,ValueError,TypeError,KeyError):
        return None

SCHEMA = """
CREATE TABLE IF NOT EXISTS accounts (
 uid TEXT PRIMARY KEY, login TEXT UNIQUE NOT NULL, role TEXT NOT NULL,
 token_hash TEXT UNIQUE, expires INTEGER NOT NULL, queue_key TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS reports (
 seq INTEGER PRIMARY KEY, id TEXT NOT NULL UNIQUE, uid TEXT NOT NULL REFERENCES accounts,
 received INTEGER NOT NULL, machine TEXT NOT NULL, asset TEXT NOT NULL, code TEXT NOT NULL,
 digest TEXT NOT NULL, document TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS reports_machine ON reports(machine,seq);
CREATE INDEX IF NOT EXISTS reports_code ON reports(machine,asset,code);
CREATE TABLE IF NOT EXISTS evidence (
 report TEXT NOT NULL REFERENCES reports(id), phase TEXT NOT NULL, ordinal INTEGER NOT NULL,
 mime TEXT NOT NULL, digest TEXT NOT NULL, body BLOB NOT NULL, PRIMARY KEY(report,phase,ordinal)
);
CREATE TABLE IF NOT EXISTS audit (
 seq INTEGER PRIMARY KEY, at INTEGER NOT NULL, uid TEXT NOT NULL, action TEXT NOT NULL, ref TEXT
);
"""

class Rejected(Exception):
    def __init__(self, status):
        self.status = status

def require(ok, status=422):
    if not ok:
        raise Rejected(status)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def validate(doc):
    fields = set("id team time machine asset author source answers incident code description correction before after version review".split())
    require(type(doc) is dict and set(doc) in (fields,fields|{"audit"}))
    require(type(doc["version"]) is int and doc["version"] == 1 and doc["review"] == "PENDENTE")
    require(type(doc["incident"]) is bool and doc["team"] in ("BLUE", "RED"))
    require(isinstance(doc["machine"],str) and doc["machine"] in MACHINES)
    for k, limit in dict(id=36, time=36, asset=80, author=90, source=200, code=100,
                         description=8000, correction=8000).items():
        require(isinstance(doc[k],str) and len(doc[k])<=limit and "\x00" not in doc[k])
        if k in ("asset","source","author"):
            require(doc[k].strip())
    require(str(UUID(doc["id"])) == doc["id"] and UUID(doc["id"]).version==4)
    require(datetime.fromisoformat(doc["time"].replace("Z","+00:00")).tzinfo is not None)
    require(doc["asset"]==doc["asset"].strip().upper() and doc["code"]==doc["code"].strip().upper())
    answers = doc["answers"]
    require(type(answers) is list and len(answers) in (0,3))
    for answer in answers:
        require(type(answer) is dict and set(answer)=={"question","answer"})
        require(isinstance(answer["question"],str) and 0<len(answer["question"].strip())<=300)
        require(answer["answer"] in ("Sim","Não","Não sei"))
    if "audit" in doc:
        a=doc["audit"]
        require(type(a) is dict and set(a)=={"kind","category","risk","outcome","candidate"})
        require(all(isinstance(v,str) for v in a.values()))
        require(a["kind"] in ("error","service") and not answers and doc["description"].strip())
        require(a["category"] in (ERROR_CATEGORIES if a["kind"]=="error" else SERVICE_CATEGORIES))
        require(a["risk"] in RISKS and a["outcome"] in OUTCOMES)
        require(a["candidate"]=="" or (a["kind"]=="service" and re.fullmatch(r"POD-C[0-9]{3}",a["candidate"]) and candidate_family(a["candidate"])==doc["machine"]))
        require(doc["incident"]==(a["kind"]=="error" or a["risk"]==RISKS[0]))
        require(a["outcome"]!=OUTCOMES[1] or doc["correction"].strip())
    else:
        require(doc["incident"] == (not answers or any(a["answer"]!="Não" for a in answers)))
        require(not doc["incident"] or doc["description"].strip())
        require(doc["incident"] or not (doc["code"] or doc["correction"] or doc["after"]))
    require(not doc["after"] or doc["correction"].strip())
    images=[]
    meta={**doc,"before":[],"after":[]}
    for phase in ("before","after"):
        require(type(doc[phase]) is list and len(doc[phase])<=3)
        for i,url in enumerate(doc[phase]):
            require(isinstance(url,str) and len(url)<=8_000_024)
            header, _, encoded=url.partition(",")
            require(header in ("data:image/png;base64","data:image/jpeg;base64","data:image/webp;base64"))
            raw=base64.b64decode(encoded, validate=True)
            require(0<len(raw)<=6_000_000)
            mime=header[5:-7]
            try:
                with Image.open(io.BytesIO(raw), formats=["PNG","JPEG","WEBP"]) as image:
                    require(Image.MIME[image.format]==mime and image.width*image.height<=32_000_000)
                    require(not getattr(image, "is_animated", False))
                    image.verify()
            except (OSError, KeyError, SyntaxError, Image.DecompressionBombError):
                raise Rejected(422) from None
            sha=digest(raw)
            meta[phase].append(dict(sha256=sha,mime=mime,size=len(raw)))
            images.append((doc["id"],phase,i,mime,sha,raw))
    return json.dumps(meta,sort_keys=True,ensure_ascii=False,separators=(",",":")),images

class Store:
    def __init__(self,path):
        self.path=Path(path).resolve()
        if self.path.is_relative_to(Path(__file__).resolve().parents[1]):
            raise RuntimeError("Use um volume privado fora do projeto.")
        self.path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
        if not self.path.exists():
            self.path.touch(mode=0o600,exist_ok=False)
        if os.name=="posix" and self.path.stat().st_mode & 0o077:
            raise RuntimeError("Restrinja o arquivo ao usuário do serviço (0600).")
        with self.connect() as db:
            db.executescript(SCHEMA)

    @contextmanager
    def connect(self):
        db=sqlite3.connect(self.path,timeout=10)
        db.row_factory=sqlite3.Row
        try:
            db.execute("PRAGMA foreign_keys=ON")
            with db:
                yield db
        finally:
            db.close()

    def issue(self, login, role, hours):
        require(re.fullmatch(r"[A-Za-z0-9._@-]{1,90}",login) and role in ROLES and 1<=hours<=720)
        secret=secrets.token_urlsafe(32)
        with self.connect() as db:
            db.execute("""INSERT INTO accounts VALUES(?,?,?,?,?,?)
                ON CONFLICT(login) DO UPDATE SET role=excluded.role, token_hash=excluded.token_hash,
                expires=excluded.expires""",
                (str(uuid4()),login,role,digest(secret.encode()),int(time.time()+hours*3600),
                 base64.b64encode(secrets.token_bytes(32)).decode()))
            db.execute("INSERT INTO audit(at,uid,action) SELECT ?,uid,'issue' FROM accounts WHERE login=?",
                       (int(time.time()),login))
        return secret

    def revoke(self,login):
        with self.connect() as db:
            require(db.execute("UPDATE accounts SET token_hash=NULL,expires=0 WHERE login=?",(login,)).rowcount,404)
            db.execute("INSERT INTO audit(at,uid,action) SELECT ?,uid,'revoke' FROM accounts WHERE login=?",
                       (int(time.time()),login))

    def auth(self,db,token,write=False):
        require(isinstance(token,str) and len(token)==43,401)
        row=db.execute("SELECT uid,login,role,expires,queue_key FROM accounts WHERE token_hash=? AND expires>?",
                       (digest(token.encode()),int(time.time()))).fetchone()
        require(row,401)
        require(not write or row["role"]=="tecnico",403)
        return dict(row)

    def who(self,token,write=False):
        with self.connect() as db:
            return self.auth(db,token,write)

    def save(self,token,doc):
        self.who(token,True)
        body,images=validate(doc)
        sha=digest(body.encode())
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.auth(db,token,True)
            require(doc["author"]==actor["login"],403)
            old=db.execute("SELECT uid,digest,received FROM reports WHERE id=?",(doc["id"],)).fetchone()
            if old:
                require(old["uid"]==actor["uid"] and old["digest"]==sha,409)
                return dict(id=doc["id"],received=old["received"],repeated=True)
            now=int(time.time())
            db.execute("INSERT INTO reports(id,uid,received,machine,asset,code,digest,document) VALUES(?,?,?,?,?,?,?,?)",
                       (doc["id"],actor["uid"],now,doc["machine"],doc["asset"],doc["code"],sha,body))
            db.executemany("INSERT INTO evidence VALUES(?,?,?,?,?,?)",images)
            db.execute("INSERT INTO audit(at,uid,action,ref) VALUES(?,?,'create',?)",(now,actor["uid"],doc["id"]))
        return dict(id=doc["id"],received=now,repeated=False)

    def history(self,token,machine,before):
        require(machine in MACHINES and 0<before<=2**63-1)
        with self.connect() as db:
            self.auth(db,token)
            rows=db.execute("""SELECT seq,document,received,CASE WHEN r.code<>'' AND COALESCE(json_extract(r.document,'$.audit.kind'),'')!='service' THEN
              (SELECT count(*) FROM reports WHERE machine=r.machine AND asset=r.asset AND code=r.code
               AND COALESCE(json_extract(document,'$.audit.kind'),'')!='service')
              END AS matches,
              CASE WHEN r.code='' AND json_extract(r.document,'$.audit.kind')='error' THEN
              (SELECT count(*) FROM reports WHERE machine=r.machine AND asset=r.asset AND code=''
               AND json_extract(document,'$.audit.kind')='error'
               AND json_extract(document,'$.audit.category')=json_extract(r.document,'$.audit.category'))
              END AS category_matches FROM reports r WHERE machine=? AND seq<? ORDER BY seq DESC LIMIT 26""",
              (machine,before)).fetchall()
            return dict(items=[dict(**json.loads(r["document"]),received=r["received"],matches=r["matches"],category_matches=r["category_matches"])
                               for r in rows[:25]],next=rows[24]["seq"] if len(rows)>25 else None)

    def detail(self,token,ref):
        with self.connect() as db:
            actor=self.auth(db,token)
            row=db.execute("SELECT document FROM reports WHERE id=?",(ref,)).fetchone()
            require(row,404)
            doc=json.loads(row["document"])
            for r in db.execute("SELECT * FROM evidence WHERE report=?",(ref,)):
                require(digest(r["body"])==r["digest"],500)
                doc[r["phase"]][r["ordinal"]]="data:"+r["mime"]+";base64,"+base64.b64encode(r["body"]).decode()
            db.execute("INSERT INTO audit(at,uid,action,ref) VALUES(?,?,'read_detail',?)",
                       (int(time.time()),actor["uid"],ref))
            return doc

    def backup(self,target):
        p=Path(target).resolve()
        require(not p.is_relative_to(Path(__file__).resolve().parents[1]))
        p.touch(mode=0o600,exist_ok=False)
        copy=sqlite3.connect(p)
        try:
            with self.connect() as db:
                db.backup(copy)
            require(copy.execute("PRAGMA integrity_check").fetchone()[0]=="ok",500)
        finally:
            copy.close()
