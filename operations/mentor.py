"""Scoped, append-only Mentor pilot. Review is not operational authorization."""
import base64
import io
import json
import re
import time
import unicodedata
from datetime import date, datetime, timedelta
from pathlib import Path
from uuid import UUID
from PIL import Image
from .store import MACHINES, Rejected, require, digest
from .scheduler import Plan, due, WEEKS

SCHEMA = """
CREATE TABLE IF NOT EXISTS mentor_grants (
 uid TEXT NOT NULL REFERENCES accounts, family TEXT NOT NULL, asset TEXT NOT NULL,
 can_write INTEGER NOT NULL, can_review INTEGER NOT NULL, can_receive INTEGER NOT NULL,
 PRIMARY KEY(uid,family,asset)
);
CREATE TABLE IF NOT EXISTS mentor_records (
 seq INTEGER PRIMARY KEY, id TEXT UNIQUE NOT NULL, uid TEXT NOT NULL REFERENCES accounts,
 family TEXT NOT NULL, asset TEXT NOT NULL, kind TEXT NOT NULL, received INTEGER NOT NULL,
 digest TEXT NOT NULL, document TEXT NOT NULL, photo BLOB
);
CREATE INDEX IF NOT EXISTS mentor_scope ON mentor_records(family,asset,kind,seq);
CREATE TABLE IF NOT EXISTS mentor_events (
 seq INTEGER PRIMARY KEY, id TEXT UNIQUE NOT NULL, record TEXT NOT NULL REFERENCES mentor_records(id),
 uid TEXT NOT NULL REFERENCES accounts, action TEXT NOT NULL, note TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mentor_record_events ON mentor_events(record,seq);
"""
KINDS = {
 "lesson": ("title symptom signal hypothesis discarded evidence action verification why different prevention beginner",
            "title symptom evidence"),
 "baseline": ("parameter value unit context evidence limits", "parameter value unit context"),
 "handover": ("period pending completed next evidence", "period pending"),
 "playbook": ("applicability criteria competence safety authority evidence", "applicability criteria competence safety authority evidence"),
 "plan": ("title cadence anchor rationale authority criteria competence safety", "title cadence anchor rationale authority criteria competence safety"),
}
CADENCES = {*WEEKS, "DAILY", "MONTH"}
MAX_PHOTO = 6_000_000

def string(value, limit, required=False):
    require(type(value) is str and len(value) <= limit and not any(ord(c)<32 and c not in "\r\n\t" for c in value))
    require(not required or bool(value.strip()))
    return value

def uuid(value):
    string(value,36,True)
    try:
        require(str(UUID(value)) == value and UUID(value).version == 4)
    except ValueError:
        raise Rejected(422) from None
    return value

def scope(family, asset):
    require(type(family) is str and family in MACHINES)
    string(asset,80,True)
    require(asset == asset.strip().upper() and all(c.isprintable() for c in asset))
    return family,asset

def timestamp(value):
    string(value,36,True)
    try:
        require(datetime.fromisoformat(value.replace("Z","+00:00")).tzinfo is not None)
    except ValueError:
        raise Rejected(422) from None

def normalized(s):
    return "".join(c for c in unicodedata.normalize("NFD",str(s or "").lower()) if unicodedata.category(c)!="Mn").strip()

def historical(doc):
    return bool(doc.get("archived") or doc.get("revoked") is True or
        any(re.fullmatch(r"obsolet[ao]|revogad[ao]|revoked|obsolete|arquivad[ao]",normalized(doc.get(k))) for k in ("vigencia","status_documental")))

def validate_photo(value):
    if value is None:
        return None,None
    string(value,8_000_024,True)
    head,_,body=value.partition(",")
    require(head in ("data:image/png;base64","data:image/jpeg;base64","data:image/webp;base64"))
    try:
        raw=base64.b64decode(body,validate=True)
        require(0<len(raw)<=MAX_PHOTO)
        mime=head[5:-7]
        with Image.open(io.BytesIO(raw),formats=["PNG","JPEG","WEBP"]) as img:
            require(Image.MIME[img.format]==mime and img.width*img.height<=32_000_000 and not getattr(img,"is_animated",False))
            img.verify()
    except (ValueError,OSError,KeyError,SyntaxError,Image.DecompressionBombError):
        raise Rejected(422) from None
    return dict(mime=mime,sha256=digest(raw),size=len(raw)),raw

def review_state(events):
    return {"review":"REVISADO","return":"DEVOLVIDO","receive":"RECEBIDO"}.get(events[-1]["action"],"PENDENTE") if events else "PENDENTE"

class MentorRepository:
    def __init__(self, store, catalog_path=None):
        self.store=store
        self.catalog_path=Path(catalog_path or Path(__file__).resolve().parents[1]/"acervo"/"catalog.json")
        with store.connect() as db:
            db.executescript(SCHEMA)

    def catalog(self):
        try:
            return json.loads(self.catalog_path.read_text(encoding="utf8"))
        except (OSError,ValueError):
            raise Rejected(503) from None

    def references(self, doc, catalog):
        family=doc["family"]
        source=doc["source"]
        if source is not None:
            if type(source) is not dict or set(source)!={"id","code","revision","date","sha256"} or type(source["id"]) is not str or len(source["id"])>100:
                return False
            original=catalog.get("documents",{}).get(source["id"])
            if not original or original.get("group")!=family or historical(original) or not re.fullmatch(r"[0-9a-f]{64}",str(original.get("sha256",""))):
                return False
            if source!={k:original.get(k) for k in ("id","code","revision","date","sha256")}:
                return False
        for key,prefix,collection in (("relatedPlaybook","PB-","checks"),("relatedFailure","","failures")):
            ref=doc[key]
            if ref is not None:
                if type(ref) is not str or len(ref)>100 or not any(prefix+x["id"]==ref and x["asset_familia"]==family for x in catalog.get(collection,[])):
                    return False
        return True

    def validate(self, doc):
        require(type(doc) is dict and set(doc)==set("schema id createdAt kind family asset team source relatedPlaybook relatedFailure fields photo".split()))
        require(doc["schema"]=="vcp3.mentor-shared.v1")
        uuid(doc["id"]); timestamp(doc["createdAt"]); scope(doc["family"],doc["asset"])
        require(type(doc["kind"]) is str and doc["kind"] in KINDS and doc["team"] in ("BLUE","RED"))
        allowed,required=map(str.split,KINDS[doc["kind"]])
        fields=doc["fields"]
        require(type(fields) is dict and set(fields)==set(allowed))
        for key in allowed:
            string(fields[key],4000,key in required)
        if doc["kind"] in ("plan","playbook"):
            require(doc["source"] is not None and doc["relatedPlaybook"] is not None)
        if doc["kind"]=="plan":
            require(fields["cadence"] in CADENCES)
            try:
                require(date.fromisoformat(fields["anchor"]).isoformat()==fields["anchor"])
            except ValueError:
                raise Rejected(422) from None
        require(self.references(doc,self.catalog()))
        photo,raw=validate_photo(doc["photo"])
        return {**doc,"photo":photo},raw

    def audit(self,db,actor,action,ref):
        db.execute("INSERT INTO audit(at,uid,action,ref) VALUES(?,?,?,?)",(int(time.time()),actor["uid"],action,ref))

    def grant(self,login,family,asset,write=False,review=False,receive=False):
        scope(family,asset)
        require(all(type(v) is bool for v in (write,review,receive)))
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=db.execute("SELECT uid,role FROM accounts WHERE login=?",(login,)).fetchone()
            require(actor,404)
            require(not (write or review or receive) or actor["role"]=="tecnico",403)
            db.execute("INSERT INTO mentor_grants VALUES(?,?,?,?,?,?) ON CONFLICT(uid,family,asset) DO UPDATE SET can_write=excluded.can_write,can_review=excluded.can_review,can_receive=excluded.can_receive",(actor["uid"],family,asset,write,review,receive))
            self.audit(db,actor,"mentor_grant",json.dumps({"family":family,"asset":asset,"write":write,"review":review,"receive":receive}))

    def revoke(self,login,family,asset):
        scope(family,asset)
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=db.execute("SELECT uid FROM accounts WHERE login=?",(login,)).fetchone()
            require(actor,404)
            require(db.execute("DELETE FROM mentor_grants WHERE uid=? AND family=? AND asset=?",(actor["uid"],family,asset)).rowcount,404)
            self.audit(db,actor,"mentor_revoke_scope",json.dumps({"family":family,"asset":asset}))

    def scopes(self,token):
        with self.store.connect() as db:
            actor=self.store.auth(db,token)
            rows=db.execute("SELECT family,asset,can_write,can_review,can_receive FROM mentor_grants WHERE uid=? ORDER BY family,asset",(actor["uid"],)).fetchall()
            return dict(login=actor["login"],role=actor["role"],expires=actor["expires"],
                scopes=[dict(family=r["family"],asset=r["asset"],**{k[4:]:bool(r[k]) and actor["role"]=="tecnico" for k in ("can_write","can_review","can_receive")}) for r in rows])

    def permitted(self,db,actor,family,asset,cap=None,missing=403):
        r=db.execute("SELECT * FROM mentor_grants WHERE uid=? AND family=? AND asset=?",(actor["uid"],family,asset)).fetchone()
        require(r,missing)
        require(cap is None or (actor["role"]=="tecnico" and r["can_"+cap]),403)
        return r

    def record(self,db,actor,ref,cap=None,photo=False):
        uuid(ref)
        row=db.execute("SELECT r.seq,r.id,r.uid,r.family,r.asset,r.kind,r.received,r.digest,r.document,a.login author"+(",r.photo" if photo else "")+" FROM mentor_records r JOIN accounts a ON a.uid=r.uid WHERE r.id=?",(ref,)).fetchone()
        require(row,404)
        self.permitted(db,actor,row["family"],row["asset"],cap,404)
        return row

    def events(self,db,ref):
        return [dict(r) for r in db.execute("SELECT e.id,e.action,e.note,e.at,a.login author FROM mentor_events e JOIN accounts a ON a.uid=e.uid WHERE e.record=? ORDER BY e.seq",(ref,))]

    def view(self,db,row,catalog):
        doc=json.loads(row["document"])
        events=self.events(db,row["id"])
        return {**doc,"author":row["author"],"received":row["received"],"state":review_state(events),"events":events,
                "referenceCurrent":self.references(doc,catalog) if doc["source"] or doc["relatedPlaybook"] or doc["relatedFailure"] else None}

    def save(self,token,doc):
        self.store.who(token,True)
        normalized_doc,photo=self.validate(doc)
        body=json.dumps(normalized_doc,sort_keys=True,ensure_ascii=False,separators=(",",":"))
        sha=digest(body.encode())
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.store.auth(db,token,True)
            self.permitted(db,actor,doc["family"],doc["asset"],"write")
            old=db.execute("SELECT uid,digest,received FROM mentor_records WHERE id=?",(doc["id"],)).fetchone()
            if old:
                require(old["uid"]==actor["uid"] and old["digest"]==sha,409)
                return dict(id=doc["id"],received=old["received"],repeated=True)
            now=int(time.time())
            db.execute("INSERT INTO mentor_records(id,uid,family,asset,kind,received,digest,document,photo) VALUES(?,?,?,?,?,?,?,?,?)",
                (doc["id"],actor["uid"],doc["family"],doc["asset"],doc["kind"],now,sha,body,photo))
            self.audit(db,actor,"mentor_create",doc["id"])
            return dict(id=doc["id"],received=now,repeated=False)

    def list(self,token,family,asset,kind,before=2**63-1):
        scope(family,asset); require(kind in KINDS and 0<before<=2**63-1)
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.store.auth(db,token)
            self.permitted(db,actor,family,asset)
            catalog=self.catalog()
            rows=db.execute("SELECT r.seq,r.id,r.uid,r.family,r.asset,r.kind,r.received,r.digest,r.document,a.login author FROM mentor_records r JOIN accounts a ON a.uid=r.uid WHERE family=? AND asset=? AND kind=? AND r.seq<? ORDER BY r.seq DESC LIMIT 26",(family,asset,kind,before)).fetchall()
            self.audit(db,actor,"mentor_list",json.dumps(dict(family=family,asset=asset,kind=kind)))
            return dict(items=[self.view(db,r,catalog) for r in rows[:25]],next=rows[24]["seq"] if len(rows)>25 else None)

    def detail(self,token,ref):
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.store.auth(db,token)
            row=self.record(db,actor,ref,photo=True)
            doc=self.view(db,row,self.catalog())
            if doc["photo"]:
                raw=row["photo"]
                require(raw and digest(raw)==doc["photo"]["sha256"],500)
                doc["photo"]={**doc["photo"],"content":"data:"+doc["photo"]["mime"]+";base64,"+base64.b64encode(raw).decode()}
            self.audit(db,actor,"mentor_detail",ref)
            return doc

    def event(self,token,payload):
        require(type(payload) is dict and set(payload)=={"id","record","action","note"})
        uuid(payload["id"]); uuid(payload["record"]); string(payload["note"],2000,True)
        action=payload["action"]
        require(action in ("review","return","receive"))
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.store.auth(db,token,True)
            row=self.record(db,actor,payload["record"],"receive" if action=="receive" else "review")
            require(row["uid"]!=actor["uid"],403)
            old=db.execute("SELECT * FROM mentor_events WHERE id=?",(payload["id"],)).fetchone()
            if old:
                require(old["uid"]==actor["uid"] and all(old[k]==payload[k] for k in ("record","action","note")),409)
                return dict(id=payload["id"],repeated=True)
            events=self.events(db,row["id"])
            state=review_state(events)
            if action=="receive":
                require(row["kind"]=="handover" and state=="REVISADO",409)
            else:
                require(state=="PENDENTE",409)
                if action=="review":
                    require(self.references(json.loads(row["document"]),self.catalog()),409)
            now=int(time.time())
            db.execute("INSERT INTO mentor_events(id,record,uid,action,note,at) VALUES(?,?,?,?,?,?)",(payload["id"],row["id"],actor["uid"],action,payload["note"],now))
            self.audit(db,actor,"mentor_"+action,row["id"])
            return dict(id=payload["id"],repeated=False)

    def preview(self,token,ref,through):
        string(through,10,True)
        try:
            end=date.fromisoformat(through)
            require(end.isoformat()==through)
        except ValueError:
            raise Rejected(422) from None
        with self.store.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            actor=self.store.auth(db,token)
            row=self.record(db,actor,ref)
            require(row["kind"]=="plan" and review_state(self.events(db,ref))=="REVISADO",409)
            doc=json.loads(row["document"])
            require(self.references(doc,self.catalog()),409)
            fields=doc["fields"]
            anchor=date.fromisoformat(fields["anchor"])
            require(0<=(end-anchor).days<=366)
            # "approved" here only enables calculation for a reviewed planning proposal.
            # It never establishes a PM or operational approval.
            result=due(Plan(ref,row["asset"],doc["source"]["sha256"],anchor,fields["cadence"],True),end,limit=367)
            self.audit(db,actor,"mentor_preview",ref)
            return dict(items=result,state="PROPOSTA",through=through)
