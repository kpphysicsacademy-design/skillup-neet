import importlib.util
import tempfile
import re
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("prepare", Path(__file__).resolve().parents[1] / ".github/scripts/prepare-production-pages.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class Isolation(unittest.TestCase):
    def test_preserve_routes_and_exclude_staging(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            src = root / "src"
            src.mkdir()
            for name in ["index.html", "maths-home.html", "question-banks/bank.json", "staging-server/server.cjs", "staging-hosting/index.html", "firebase.staging.json", "nested/staging-server/secret", "tests/maths-auth-test-fixture.html", "tests/test_example.py"]:
                p = src / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(name)
            dst = root / "out"
            module.prepare(src, dst)
            self.assertEqual({str(p.relative_to(dst)) for p in dst.rglob("*") if p.is_file()}, {"index.html", "maths-home.html", "question-banks/bank.json"})
            self.assertEqual((dst / "maths-home.html").read_text(), "maths-home.html")
            self.assertTrue((src / "staging-server/server.cjs").exists())
            self.assertTrue((src / "tests/maths-auth-test-fixture.html").exists())
            with self.assertRaises(ValueError):
                module.prepare(src, dst)
    def test_publication_scope(self):
        root = Path(__file__).resolve().parents[1]
        for name in ("seo-enrich.py", "generate-sitemap.py", "seo-audit.py"):
            spec = importlib.util.spec_from_file_location("scope_" + name, root / ".github/scripts" / name)
            script = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(script)
            self.assertIn("tests", script.EXCLUDED_DIRS)
        # Fail closed on literal production references to the removed test directory.
        pattern = re.compile(r"""(?:['"\x60(=]|^)(?:https://skillupedu\.in/|/|(?:\.\.?/)*)(?:tests/)""", re.M)
        for p in root.rglob("*"):
            if not p.is_file() or p.suffix.lower() not in {".html", ".js", ".css", ".mjs"}:
                continue
            if any(part in module.EXCLUDED or part.startswith(".") or part == "node_modules" for part in p.relative_to(root).parts[:-1]):
                continue
            self.assertIsNone(pattern.search(p.read_text(encoding="utf-8", errors="replace")), str(p.relative_to(root)))

    def test_symlink_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            src = root / "src"
            src.mkdir()
            (src / "staging-server").mkdir()
            (src / "leak").symlink_to(src / "staging-server", target_is_directory=True)
            with self.assertRaises(ValueError):
                module.prepare(src, root / "out")

if __name__ == "__main__":
    unittest.main()
