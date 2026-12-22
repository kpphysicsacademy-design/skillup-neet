"""Targeted, fail-closed pilot integration. Run from repository root."""
from pathlib import Path
import re
import subprocess
import tempfile

path = Path("chemistry-mcq.html")
original = path.read_bytes().decode("utf-8")
imports = '<script src="chemistry-modules/registry.js"></script>\n<script src="chemistry-modules/unit-18/diazonium-reactions.js"></script>\n<script src="chemistry-modules/synthetic-importance-of-diazonium-salts.js"></script>\n'
anchor = "if(key==='diazonium-preparation'){"
dispatch = """if(window.SkillUpChemistryModules && window.SkillUpChemistryModules.get(key)){
 const registry=window.SkillUpChemistryModules;
 registry.render(key,'learn',learn);
 registry.render(key,'simulator',sim);
 learn.insertAdjacentHTML('afterbegin',modeStyle);
 document.getElementById('title').textContent=registry.get(key).title;
 document.title=registry.get(key).title+' | Chemistry | SkillUp';
 resilientConceptMath(learn);return;
}
"""
old = '"diazonium-salts","diazonium-preparation"].includes(key);'
new = '"diazonium-salts","diazonium-preparation","diazonium-reactions","synthetic-importance-of-diazonium-salts"].includes(key);'
def once(text, before, after):
    if text.count(before) != 1:
        raise SystemExit("Unexpected anchor count: " + before[:100])
    return text.replace(before, after, 1)
if imports in original and dispatch in original and new in original:
    print("Pilot already integrated")
    raise SystemExit(0)
if any(x in original for x in (imports, dispatch, new)):
    raise SystemExit("Partial integration detected; inspect manually")
updated = once(original, "</head>", imports + "</head>")
updated = once(updated, old, new)
updated = once(updated, anchor, dispatch + anchor)
# Verify the transformation is reversible, preserving all other source bytes.
assert updated.replace(imports, "", 1).replace(new, old, 1).replace(dispatch, "", 1) == original
for module in ("chemistry-modules/registry.js", "chemistry-modules/unit-18/diazonium-reactions.js", "chemistry-modules/synthetic-importance-of-diazonium-salts.js"):
    subprocess.run(["node", "--check", module], check=True)
# Check the modified inline script as well.
blocks = re.findall(r"<script\b[^>]*>(.*?)</script\s*>", updated, re.I | re.S)
matches = [b for b in blocks if dispatch in b]
if len(matches) != 1:
    raise SystemExit("Cannot isolate modified inline script")
with tempfile.TemporaryDirectory() as tmp:
    check = Path(tmp) / "inline.js"
    check.write_text(matches[0], encoding="utf-8")
    subprocess.run(["node", "--check", str(check)], check=True)
path.write_bytes(updated.encode("utf-8"))
print("Pilot integrated; syntax checks passed. Browser and curriculum verification still required.")
