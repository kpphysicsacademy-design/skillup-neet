from pathlib import Path
import subprocess, re, tempfile, json
p=Path("chemistry-mcq.html")
original=p.read_bytes().decode("utf-8")
curriculum=Path("chemistry-1062-concepts-base.js").read_text(encoding="utf-8")
ids=re.findall(r'"id":"([^"]+)","u":19,',curriculum)
assert len(ids)==25 and len(set(ids))==25, ids
modules=[f"chemistry-modules/unit-19/{i}.js" for i in ids]
for i,module in zip(ids,modules):
    source=Path(module).read_text(encoding="utf-8")
    assert re.search(r'\bid\s*:\s*["\']'+re.escape(i)+r'["\']',source), module
    subprocess.run(["node","--check",module],check=True)
prefix='"diazonium-salts","diazonium-preparation","diazonium-reactions","synthetic-importance-of-diazonium-salts"'
pattern=re.escape(prefix)+r'((?:,"[a-z0-9-]+")*)\]\.includes\(key\);'
matches=list(re.finditer(pattern,original))
assert len(matches)==1
m=matches[0]
existing=re.findall(r'"([^"]+)"',m.group(1))
assert all(i in ids for i in existing)
new=prefix+''.join(','+json.dumps(i) for i in ids)+'].includes(key);'
tags=''.join(f'<script src="{module}"></script>\n' for module in modules if f'<script src="{module}"></script>' not in original)
assert original.count("</head>")==1
updated=original[:m.start()]+new+original[m.end():]
updated=updated.replace("</head>",tags+"</head>",1)
reversed_source=updated.replace(new,m.group(0),1)
if tags: reversed_source=reversed_source.replace(tags,"",1)
assert reversed_source==original
for module in modules:
    assert updated.count(f'<script src="{module}"></script>')==1
blocks=[b for b in re.findall(r"<script\b[^>]*>(.*?)</script\s*>",updated,re.I|re.S) if new in b]
assert len(blocks)==1
with tempfile.TemporaryDirectory() as d:
    f=Path(d)/"check.js"
    f.write_text(blocks[0],encoding="utf-8")
    subprocess.run(["node","--check",str(f)],check=True)
p.write_bytes(updated.encode("utf-8"))
print("25 Biomolecules modules integrated; syntax and source preservation checks passed.")
