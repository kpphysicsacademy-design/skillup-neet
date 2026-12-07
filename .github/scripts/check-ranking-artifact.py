import pathlib, sys, tempfile, unittest
def verify(root):
    root = pathlib.Path(root)
    if not root.is_dir() or not (root / 'index.html').is_file():
        raise ValueError('Missing site root')
    for p in root.rglob('*'):
        parts = [x.lower() for x in p.relative_to(root).parts]
        if p.is_symlink() or any(x in {'ranking-dev','ranking-private','private-keys','rankedexamkeys'} for x in parts):
            raise ValueError(f'Forbidden artifact path: {p}')
        if p.is_file() and p.suffix.lower() in {'.js','.mjs','.cjs','.json','.html','.txt','.xml','.map','.md'}:
            data = p.read_bytes()
            if any(marker in data for marker in (b'RANKING_PRIVATE_KEY_CANARY',b'rankedPapers',b'rankedSessions',b'privateKeys')):
                raise ValueError(f'Forbidden ranking marker: {p}')
class GateTests(unittest.TestCase):
    def test_gate(self):
        with tempfile.TemporaryDirectory() as d:
            root=pathlib.Path(d); (root/'index.html').write_text('public'); verify(root)
            for name,body in [('ranking-dev/key.json','{}'),('assets/leak.js','RANKING_PRIVATE_KEY_CANARY')]:
                p=root/name; p.parent.mkdir(exist_ok=True); p.write_text(body)
                with self.assertRaises(ValueError): verify(root)
                p.unlink(); p.parent.rmdir()
    def test_missing(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(ValueError): verify(d)
if __name__=='__main__':
    if sys.argv[1:] == ['--test']: unittest.main(argv=[sys.argv[0]])
    elif len(sys.argv)==2: verify(sys.argv[1])
    else: sys.exit('Usage: check-ranking-artifact.py SITE or --test')
