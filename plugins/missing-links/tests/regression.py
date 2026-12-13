"""Offline acceptance tests for the Missing Links probability engine.
Run: python regression.py /path/to/missing-links-0.1.0.zip
     python regression.py bayes-candidate.py
Only execute a trusted, reviewed package; no archive extraction or network.
"""
import hashlib, json, math, sys, types, unittest, zipfile
from pathlib import Path
path = Path(sys.argv[1])
if path.suffix == '.zip':
    with zipfile.ZipFile(path) as z:
        paths = [n for n in z.namelist() if n.endswith('/scripts/bayes.py')]
        if len(paths) != 1: raise ValueError('Expected exactly one bayes.py')
        source = z.read(paths[0])
else:
    source = path.read_bytes()
b = types.ModuleType('bayes_under_test')
exec(compile(source, str(path), 'exec'), b.__dict__)
print('Input:', path.name, 'SHA256:', hashlib.sha256(path.read_bytes()).hexdigest(), flush=True)
class Acceptance(unittest.TestCase):
    opts = ['A','B']
    def test_01_valid_choice(self):
        c = b.from_decision_answer({'type':'choice','probabilities':{'A':.75,'B':.25},'confidence':.5},self.opts)
        self.assertEqual(c,{'A':.75,'B':.25})
        a,p = b.belief(self.opts,[('source',c,1)],['A'])
        self.assertEqual(a,{'A':2.75,'B':1.25})
        self.assertAlmostEqual(sum(p.values()),1)
    def test_02_refusal_is_neutral(self):
        self.assertEqual(b.from_decision_answer({'type':'refusal'},self.opts),{'A':0.,'B':0.})
    def test_03_noul(self):
        c = b.from_decision_answer({'type':'noul','noul':.75},self.opts)
        self.assertEqual(c,{'A':1.5,'B':.5})
    def test_04_reject_invalid_choice(self):
        with self.assertRaises(ValueError):
            b.from_decision_answer({'type':'choice','probabilities':{'A':-2,'B':3}},self.opts)
    def test_05_reject_non_normalized(self):
        with self.assertRaises(ValueError):
            b.from_decision_answer({'type':'choice','probabilities':{'A':.8,'B':.8}},self.opts)
    def test_06_reject_invalid_confidence(self):
        with self.assertRaises(ValueError):
            b.from_decision_answer({'type':'choice','probabilities':{'A':.5,'B':.5},'confidence':2},self.opts)
    def test_07_reject_invalid_noul(self):
        with self.assertRaises(ValueError):
            b.from_decision_answer({'type':'noul','noul':1.2},self.opts)
    def test_08_reject_score_as_distribution(self):
        with self.assertRaises(ValueError):
            b.from_decision_answer({'type':'score','score':.8},self.opts)
    def test_09_reject_nan(self):
        with self.assertRaises(ValueError):
            b.belief(self.opts,[('x',{'A':float('nan'),'B':0},1)],[])
    def test_10_reject_negative_weight(self):
        with self.assertRaises(ValueError):
            b.belief(self.opts,[('x',{'A':1,'B':0},-2)],[])
    def test_11_reject_unknown_pick(self):
        with self.assertRaises(ValueError): b.brier({'A':.5,'B':.5},'C')
    def test_12_reject_nonfinite_seal(self):
        with self.assertRaises(ValueError): b.seal('synthetic',{'A':float('nan'),'B':0},'2026-12-10')
    def test_13_deterministic_valid_seal(self):
        body,digest=b.seal('synthetic',{'B':.25,'A':.75},'2026-12-10')
        self.assertEqual(digest,hashlib.sha256(body.encode()).hexdigest())
        self.assertEqual(json.loads(body)['forecast'],{'A':.75,'B':.25})
    def test_14_valid_brier(self):
        self.assertAlmostEqual(b.brier({'A':.75,'B':.25},'A'),.125)
    def test_15_reject_invalid_rubric_level(self):
        with self.assertRaises(ValueError): b.from_rubric([{'level':-1,'lean':{'A':1}}],self.opts)
    def test_16_reject_duplicate_options(self):
        with self.assertRaises(ValueError): b.belief(['A','A'],[],[])
    def test_17_reject_unknown_tap(self):
        with self.assertRaises(ValueError): b.belief(self.opts,[],['C'])
    def test_18_reject_invalid_scores(self):
        with self.assertRaises(ValueError): b.earned_weight([-1])
if __name__ == '__main__': unittest.main(argv=[sys.argv[0]],verbosity=2)
