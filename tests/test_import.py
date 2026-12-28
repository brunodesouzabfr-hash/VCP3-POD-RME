import io
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest.mock import patch
from ingestion import add, build


class ImportTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        for module in (add, build):
            p = patch.object(module, "PRIVATE", self.folder)
            p.start()
            self.addCleanup(p.stop)
        self.db = add.db()
        self.addCleanup(self.db.close)

    def test_preserve_and_deduplicate(self):
        one = add.stage(self.db, b"linha", "primeiro.txt", "origem/primeiro.txt")
        two = add.stage(self.db, b"linha", "segundo.txt", "origem/segundo.txt")
        three = add.stage(self.db, b"outra", "primeiro.txt", "outro/primeiro.txt")
        self.assertEqual(one, two)
        self.assertNotEqual(one, three)
        self.assertEqual(
            self.db.execute("select count(*) from origins").fetchone()[0], 3
        )
        self.assertEqual(
            self.db.execute("select sum(approved) from items").fetchone()[0], 0
        )

    def test_invalid_media_and_zip(self):
        with self.assertRaises(ValueError):
            add.stage(self.db, b"wrong", ".fake.mp4", "test")
        out = io.BytesIO()
        with zipfile.ZipFile(out, "w") as z:
            z.writestr("../fora.txt", "x")
        with self.assertRaises(ValueError):
            add.stage(self.db, out.getvalue(), "teste.zip", "teste")
