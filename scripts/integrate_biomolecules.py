from pathlib import Path
import subprocess, re, tempfile
p=Path("chemistry-mcq.html")
original=p.read_bytes().decode("utf-8")
module="chemistry-modules/unit-19/biomolecules-introduction.js"
tag=f'<script src="{module}"></script>\n'
old='"diazonium-salts","diazonium-preparation","diazonium-reactions","synthetic-importance-of-diazonium-salts"].includes(key);'
new=old.replace('].includes',',"biomolecules-introduction"].includes')
subprocess.run(["node","--check",module],check=True)
if tag in original and new in original:
    raise SystemExit(0)
assert tag not in original and new not in original
assert original.count(old)==1 and original.count("</head>")==1
updated=original.replace(old,new,1).replace("</head>",tag+"</head>",1)
assert updated.replace(tag,"",1).replace(new,old,1)==original
blocks=[b for b in re.findall(r"<script\b[^>]*>(.*?)</script\s*>",updated,re.I|re.S) if new in b]
assert len(blocks)==1
with tempfile.TemporaryDirectory() as d:
    f=Path(d)/"check.js"
    f.write_text(blocks[0],encoding="utf-8")
    subprocess.run(["node","--check",str(f)],check=True)
p.write_bytes(updated.encode("utf-8"))
