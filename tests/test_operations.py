import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from uuid import uuid4
from concurrent.futures import ThreadPoolExecutor
from operations.store import Store, Rejected

def record():
    return dict(id=str(uuid4()),version=1,team="BLUE",machine="TITAN",asset="QA-1",time="2026-12-29T10:00:00Z",
                author="ana",incident=True,code="QA",description="Verificação de teste",correction="",
                before=[],after=[],answers=[],source="Ensaio",review="PENDENTE")

class TestJournal(unittest.TestCase):
    def setUp(self):
        self.tmp=TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db=Store(Path(self.tmp.name)/"main.db")
        self.writer=self.db.issue("ana","tecnico",12)
        self.reader=self.db.issue("beto","consulta",12)

    def rejected(self,code,func,*args):
        with self.assertRaises(Rejected) as ctx:
            func(*args)
        self.assertEqual(ctx.exception.status,code)

    def test_authentication(self):
        d=record()
        self.rejected(401,self.db.history,"","TITAN",999)
        self.rejected(403,self.db.save,self.reader,d)
        self.rejected(403,self.db.save,self.writer,dict(d,author="beto"))
        key=self.db.who(self.writer)["queue_key"]
        self.db.revoke("ana")
        self.rejected(401,self.db.save,self.writer,d)
        new=self.db.issue("ana","tecnico",2)
        self.assertEqual(key,self.db.who(new)["queue_key"])
        with self.db.connect() as db:
            db.execute("UPDATE accounts SET expires=0")
        self.rejected(401,self.db.detail,new,d["id"])

    def test_atomic_retries_and_restore(self):
        d=record()
        with ThreadPoolExecutor(4) as pool:
            receipts=list(pool.map(lambda _:self.db.save(self.writer,d),range(4)))
        self.assertEqual(sum(not x["repeated"] for x in receipts),1)
        self.rejected(409,self.db.save,self.writer,dict(d,description="alterado"))
        target=Path(self.tmp.name)/"snap.db"
        self.db.backup(target)
        self.assertEqual(Store(target).detail(self.reader,d["id"]),d)
        with self.db.connect() as db:
            self.assertEqual(db.execute("SELECT count(*) FROM audit WHERE action='create'").fetchone()[0],1)

    def test_reject_invalid_evidence(self):
        d=record()
        for change in [dict(before=["data:image/jpeg;base64,YQ=="]),dict(incident=False),dict(review="PASS"),dict(asset="")]:
            self.rejected(422,self.db.save,self.writer,dict(d,**change))
        self.assertFalse(self.db.history(self.reader,"TITAN",999)["items"])

    def test_paging_and_recurrence(self):
        for n in range(27):
            self.db.save(self.writer,dict(record(),asset="QA-1" if n else "QA-2"))
        page=self.db.history(self.reader,"TITAN",999)
        self.assertEqual(len(page["items"]),25)
        self.assertEqual(page["items"][0]["matches"],26)
        rest=self.db.history(self.reader,"TITAN",page["next"])
        self.assertEqual([x["matches"] for x in rest["items"]],[26,1])
        self.assertFalse(self.db.history(self.reader,"ESTA",999)["items"])
