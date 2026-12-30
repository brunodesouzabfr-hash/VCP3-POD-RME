import json
import tempfile
import unittest
from pathlib import Path
from api.library import Library


class SearchContract(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        docs = {}
        for id, group, archive in [
            ("A", "LAB", False),
            ("B", "LAB", True),
            ("C", "TEST", False),
        ]:
            docs[id] = dict(
                id=id,
                group=group,
                title="Texto de teste",
                code="SOP-VCP3-024",
                revision="01",
                date=None,
                archived=archive,
                chunks=[
                    dict(
                        id=id + "-1",
                        section="exemplo",
                        text="Alimentador de papel",
                        lines=[1, 1],
                    )
                ],
            )
        self.path = Path(folder.name) / "catalog.json"
        self.path.write_text(
            json.dumps(
                dict(
                    documents=docs,
                    equipment={},
                    media={},
                    training=[],
                    components=[],
                    failures=[],
                )
            ),
            encoding="utf-8",
        )
        self.lib = Library(self.path)

    def test_literal_and_scope(self):
        self.assertEqual([x["id"] for x in self.lib.search("VSOP-024", "LAB")], ["A"])
        self.assertEqual(len(self.lib.search("VSOP-024", "LAB", archive=True)), 2)

    def test_synonym_citation(self):
        self.assertEqual(
            self.lib.evidence("puxando", "TEST")["evidence"][0]["chunk"], "C-1"
        )
        self.assertEqual(self.lib.search("zzzzzz"), [])

    def test_explicit_revocation_and_procedure_anchor(self):
        data=json.loads(self.path.read_text())
        data["documents"]["A"]["vigencia"]="revogada"
        data["documents"]["C"]["chunks"].append(dict(id="C-procedimento-2", section="procedimento", text="Alimentador de papel", lines=[2,3]))
        self.path.write_text(json.dumps(data))
        lib=Library(self.path)
        self.assertEqual(lib.search("VSOP-024","LAB"),[])
        self.assertEqual(lib.evidence("VSOP-024","TEST")["evidence"][0]["chunk"],"C-procedimento-2")
        self.assertEqual(lib.search("papel","LAB","document"),[])
    def test_metadata_only_empty(self):
        self.assertEqual(self.lib.search(""), [])


class RealCorpus(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.root = Path(__file__).resolve().parents[1]
        if not (cls.root / "private/catalog.json").exists():
            raise unittest.SkipTest("Acervo privado ausente")
        cls.lib = Library(cls.root / "private/catalog.json")

    def test_source_objects(self):
        import hashlib

        for id, d in self.lib.data["documents"].items():
            if d.get("original"):
                p = (
                    self.root
                    / "private/objects"
                    / self.lib.data["resources"][id]["file"]
                )
                self.assertEqual(
                    hashlib.sha256(p.read_bytes()).hexdigest(), d["sha256"]
                )

    def test_media_references(self):
        for m in self.lib.data["media"].values():
            self.assertTrue(set(m["docs"]) <= self.lib.data["documents"].keys())
            self.assertTrue(
                (
                    self.root
                    / "private/objects"
                    / self.lib.data["resources"][m["id"]]["file"]
                ).is_file()
            )

    def test_source_anchors(self):
        for r in self.lib.data["failures"] + self.lib.data["components"]:
            for ref in r["referencias_locais"]:
                d = self.lib.item("document", ref["document_id"])
                self.assertIsNotNone(d)
                self.assertTrue(
                    {x["chunk_id"] for x in ref.get("chunks", [])}
                    <= {x["id"] for x in d["chunks"]}
                )

    def test_literal_alarm(self):
        self.assertTrue(
            any(r["codigo_alarme_literal"] == "010E" for r in self.lib.data["failures"])
        )
