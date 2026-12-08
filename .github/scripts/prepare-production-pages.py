import shutil
import sys
from pathlib import Path

EXCLUDED = {"staging-server", "staging-hosting", "firebase.staging.json", ".git", ".github", "tests"}

def prepare(source, target):
    source, target = Path(source).resolve(), Path(target).resolve()
    if target.exists() or target == source or source in target.parents:
        raise ValueError("Artifact destination must be new and outside source")
    def ignore(directory, names):
        return [n for n in names if n in EXCLUDED]
    shutil.copytree(source, target, ignore=ignore, symlinks=True)
    for p in target.rglob("*"):
        if p.name in EXCLUDED or p.is_symlink():
            raise ValueError(f"Forbidden artifact entry: {p}")
    for p in source.iterdir():
        if p.name not in EXCLUDED and not (target / p.name).exists():
            raise ValueError(f"Missing production entry: {p.name}")

if __name__ == "__main__":
    prepare(*sys.argv[1:])
