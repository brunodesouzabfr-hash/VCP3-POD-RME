"""Synthetic fixtures: resource isolation, immutable review, receipt and schedule preview."""
import base64
import io
import json
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
from uuid import uuid4
from PIL import Image
from operations.store import Store, Rejected
from operations.mentor import MentorRepository, KINDS

class MentorTest(unittest.TestCase):
    def setUp(self):
        self.tmp=TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path=Path(self.tmp.name)
        self.source=dict(id="QA-DOC",code="QA",revision="QA-R1",date="2026-01-01",sha256="a"*64)
        self.catalog=dict(documents={"QA-DOC":dict(self.source,group="VAREO",archived=False),
                                  "QA-OLD":dict(self.source,id="QA-OLD",group="VAREO",archived=True),
                                  "QA-OTHER":dict(self.source,id="QA-OTHER",group="TITAN",archived=False)},
                          checks=[dict(id="QA-PB",asset_familia="VAREO"),dict(id="QA-OTHER-PB",asset_familia="TITAN")],
                          failures=[dict(id="QA-F",asset_familia="VAREO")])
        self.catalog_file=self.path/"catalog.json"
        self.write_catalog()
        self.store=Store(self.path/"test.db")
        self.repo=MentorRepository(self.store,self.catalog_file)
        self.ana=self.store.issue("ana","tecnico",12)
        self.beto=self.store.issue("beto","tecnico",12)
        self.reader=self.store.issue("leo","consulta",12)
        self.other=self.store.issue("outro","tecnico",12)
        self.repo.grant("ana","VAREO","QA-1",True,True,True)
        self.repo.grant("beto","VAREO","QA-1",False,True,True)
        self.repo.grant("leo","VAREO","QA-1")
        self.repo.grant("outro","VAREO","QA-2",True,True,True)

    def write_catalog(self):
        self.catalog_file.write_text(json.dumps(self.catalog))

    def draft(self,kind="lesson",**overrides):
        fields={key:"QA sintético" for key in KINDS[kind][0].split()}
        if kind=="plan":
            fields.update(cadence="MONTH",anchor="2026-01-31")
        return dict(dict(schema="vcp3.mentor-shared.v1",id=str(uuid4()),createdAt="2026-12-30T13:00:00Z",
                         kind=kind,family="VAREO",asset="QA-1",team="BLUE",source=self.source.copy(),
                         relatedPlaybook="PB-QA-PB",relatedFailure="QA-F",fields=fields,photo=None),**overrides)

    def event(self,d,action,token=None,**patch):
        return self.repo.event(token or self.beto,dict(dict(id=str(uuid4()),record=d["id"],action=action,note="QA revisão de registro"),**patch))

    def denied(self,status,fn,*args,**kwargs):
        with self.assertRaises(Rejected) as cm:
            fn(*args,**kwargs)
        self.assertEqual(cm.exception.status,status)

    def test_isolation_and_revocation(self):
        self.assertEqual(self.repo.scopes(self.other)["scopes"][0]["asset"],"QA-2")
        self.denied(401,self.repo.scopes,"")
        self.denied(403,self.repo.grant,"leo","VAREO","QA-1",True)
        d=self.draft()
        self.denied(403,self.repo.save,self.reader,d)
        self.denied(403,self.repo.save,self.other,d)
        self.repo.save(self.ana,d)
        self.denied(404,self.repo.detail,self.other,d["id"])
        self.denied(403,self.repo.list,self.other,"VAREO","QA-1","lesson")
        self.assertEqual(self.repo.detail(self.reader,d["id"])["author"],"ana")
        self.repo.revoke("leo","VAREO","QA-1")
        self.denied(404,self.repo.detail,self.reader,d["id"])
        self.assertEqual(self.repo.scopes(self.reader)["scopes"],[])
        self.store.revoke("ana")
        self.denied(401,self.repo.detail,self.ana,d["id"])
        rotated=self.store.issue("ana","consulta",1)
        self.assertFalse(self.repo.scopes(rotated)["scopes"][0]["write"])
        self.denied(403,self.repo.save,rotated,self.draft())

    def test_immutable_review_and_handover(self):
        d=self.draft("handover")
        self.repo.save(self.ana,d)
        self.denied(409,self.event,d,"receive")
        self.denied(403,self.event,d,"review",self.ana)
        self.denied(403,self.event,d,"review",self.reader)
        self.denied(404,self.event,d,"review",self.other)
        event_id=str(uuid4())
        self.assertFalse(self.event(d,"review",id=event_id)["repeated"])
        self.assertTrue(self.event(d,"review",id=event_id)["repeated"])
        self.denied(409,self.event,d,"review",id=event_id,note="alterado")
        self.denied(403,self.event,d,"receive",self.ana)
        self.event(d,"receive")
        detail=self.repo.detail(self.reader,d["id"])
        self.assertEqual(detail["state"],"RECEBIDO")
        self.assertEqual([e["action"] for e in detail["events"]],["review","receive"])
        self.assertEqual(detail["fields"],d["fields"])
        self.denied(409,self.event,d,"receive")
        self.denied(409,self.event,d,"return")
        with self.store.connect() as db:
            self.assertEqual(db.execute("SELECT count(*) FROM mentor_events").fetchone()[0],2)

    def test_reference_validation_and_return(self):
        for patch in (dict(author="supervisor"),dict(state="VALIDADO"),dict(source=dict(self.source,sha256="b"*64)),
                      dict(source=dict(self.source,id="QA-OTHER")),dict(source=dict(self.source,id="QA-OLD")),
                      dict(relatedPlaybook="PB-QA-OTHER-PB"),dict(relatedFailure="outro"),
                      dict(fields={"title":"não basta"}),dict(photo="data:image/png;base64,YQ==")):
            self.denied(422,self.repo.save,self.ana,self.draft(**patch))
        d=self.draft("playbook")
        self.repo.save(self.ana,d)
        self.catalog["documents"]["QA-DOC"]["revoked"]=True
        self.write_catalog()
        self.assertFalse(self.repo.detail(self.reader,d["id"])["referenceCurrent"])
        self.denied(409,self.event,d,"review")
        self.event(d,"return")
        self.assertEqual(self.repo.detail(self.reader,d["id"])["state"],"DEVOLVIDO")
        self.denied(409,self.event,d,"review")

    def test_plan_preview_guard(self):
        d=self.draft("plan")
        self.repo.save(self.ana,d)
        self.denied(409,self.repo.preview,self.reader,d["id"],"2026-03-31")
        self.event(d,"review")
        preview=self.repo.preview(self.reader,d["id"],"2026-03-31")
        self.assertEqual([p["due"] for p in preview["items"]],["2026-01-31","2026-02-28","2026-03-31"])
        self.assertTrue(all(x["state"]=="PENDENTE" for x in preview["items"]))
        self.assertEqual(preview,self.repo.preview(self.reader,d["id"],"2026-03-31"))
        self.denied(422,self.repo.preview,self.reader,d["id"],"2028-03-31")
        self.denied(404,self.repo.preview,self.other,d["id"],"2026-03-31")
        self.catalog["documents"]["QA-DOC"]["revision"]="QA-R2"
        self.write_catalog()
        self.denied(409,self.repo.preview,self.reader,d["id"],"2026-03-31")

    def test_idempotence_photo_backup_and_paging(self):
        data=io.BytesIO()
        Image.new("RGB",(2,2),"blue").save(data,format="PNG")
        url="data:image/png;base64,"+base64.b64encode(data.getvalue()).decode()
        d=self.draft(photo=url)
        with ThreadPoolExecutor(4) as pool:
            receipts=list(pool.map(lambda _:self.repo.save(self.ana,d),range(4)))
        self.assertEqual(sum(not r["repeated"] for r in receipts),1)
        self.denied(409,self.repo.save,self.ana,dict(d,fields=dict(d["fields"],title="alterado")))
        for _ in range(26):
            self.repo.save(self.ana,self.draft())
        page=self.repo.list(self.reader,"VAREO","QA-1","lesson")
        self.assertEqual(len(page["items"]),25)
        rest=self.repo.list(self.reader,"VAREO","QA-1","lesson",page["next"])
        self.assertEqual(len(rest["items"]),2)
        self.assertNotIn("content",rest["items"][-1]["photo"])
        self.assertEqual(self.repo.detail(self.reader,d["id"])["photo"]["content"],url)
        self.event(d,"review")
        target=self.path/"backup.db"
        self.store.backup(target)
        restored=MentorRepository(Store(target),self.catalog_file)
        self.assertEqual(restored.detail(self.reader,d["id"])["state"],"REVISADO")
        self.assertEqual(restored.detail(self.reader,d["id"])["photo"]["content"],url)

if __name__=="__main__":
    unittest.main()
