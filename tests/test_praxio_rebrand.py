import importlib.util
from pathlib import Path
import unittest
import tempfile

script = Path(__file__).resolve().parents[1] / ".github/scripts/praxio-rebrand.py"
if not script.exists():
    script = Path(__file__).with_name("rebrand.py")
spec = importlib.util.spec_from_file_location("praxio_rebrand", script)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

class BrandingTests(unittest.TestCase):
    def test_safe_replacement(self):
        source = """<!doctype html><html><head><title>SkillUp | Physics</title>
<meta name="description" content="Learn with SkillUp.">
<meta name="skillup-release" content="SkillUp">
<link rel="canonical" href="https://skillupedu.in/"><style>.skillup-logo{}</style></head>
<body><h1>SKILLUP Academy</h1><a href="skillup-logo.svg" id="skillup-home" aria-label="SkillUp Home">SkillUp</a>
<img src="skillup-logo-exact.webp" alt="SkillUp logo">
<script>localStorage.setItem('skillup.progress', 'SkillUp'); window.SkillUpAuth = true;</script>
<code>SkillUp</code><input name="SkillUp" value="SkillUp" placeholder="Ask SkillUp">
<h2>SkillUp is now Praxio!</h2><p>Contact help@skillupedu.in or https://skillupedu.in.</p></body></html>"""
        output = mod.transform(source)
        for expected in ["<title>Praxio | Physics</title>", 'content="Learn with Praxio."', '<h1>Praxio Academy</h1>', 'aria-label="Praxio Home">Praxio', 'alt="Praxio logo"', 'src="/assets/praxio-mark.webp"', 'placeholder="Ask Praxio"', mod.RUNTIME]:
            self.assertIn(expected, output)
        for unchanged in ['content="SkillUp"', 'href="https://skillupedu.in/"', 'href="skillup-logo.svg" id="skillup-home"', "localStorage.setItem('skillup.progress', 'SkillUp'); window.SkillUpAuth = true;", '<code>SkillUp</code>', 'name="SkillUp" value="SkillUp"', 'SkillUp is now Praxio!', 'help@skillupedu.in or https://skillupedu.in.']:
            self.assertIn(unchanged, output)
        self.assertIn(mod.MENTOR, output)
        self.assertEqual(output.count(mod.MENTOR), 1)
        self.assertEqual(output, mod.transform(output))

    def test_only_public_pages(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "tests").mkdir()
            (root / "tests/demo.html").write_text("<body>SkillUp</body>")
            (root / "index.html").write_text("<body>SkillUp</body>")
            self.assertEqual(mod.apply(root), (1,1))
            self.assertIn("Praxio", (root / "index.html").read_text())
            self.assertIn("SkillUp", (root / "tests/demo.html").read_text())

if __name__ == "__main__":
    unittest.main()
