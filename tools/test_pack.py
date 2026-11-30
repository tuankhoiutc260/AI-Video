import json, os, subprocess, sys, unittest
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
import validate_pack as V


class Pack(unittest.TestCase):
    def test_no_integrity_problems(self): self.assertEqual(V.problems(), [])

    def test_counts(self):
        idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8')); t = [p['track'] for p in idx['prompts']]
        self.assertEqual((t.count('A'), t.count('B'), t.count('C')), (9, 5, 20))

    def test_chain_is_connected(self):
        idx = {p['id']: p for p in json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))['prompts']}
        self.assertEqual(idx['A01']['next'], 'A02'); self.assertEqual(idx['A08']['next'], 'B01'); self.assertEqual(idx['B04']['next'], 'C00'); self.assertEqual(idx['C00']['next'], 'C01'); self.assertEqual(idx['C16']['next'], 'C17')

    def test_render_prompt_fills_variables(self):
        r = subprocess.run([sys.executable, os.path.join(HERE, 'render_prompt.py'), 'C04', '--set', 'TOPIC=Test topic', '--set', 'LEVEL=B', '--set', 'TARGET_DURATION=54-67', '--set', 'JOB_ID=job', '--with-master'], capture_output=True, text=True, encoding='utf-8')
        self.assertEqual(r.returncode, 0, r.stderr); self.assertIn('Test topic', r.stdout); self.assertNotIn('{{', r.stdout); self.assertIn('LUẬT LÀM VIỆC', r.stdout)

    def test_every_prompt_renders_with_defaults_plus_topic(self):
        idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))
        for p in idx['prompts']:
            r = subprocess.run([sys.executable, os.path.join(HERE, 'render_prompt.py'), p['id']], capture_output=True, text=True, encoding='utf-8'); self.assertEqual(r.returncode, 0, p['id'])
            self.assertNotIn('unresolved', r.stderr.lower(), p['id'] + ' ' + r.stderr)


if __name__ == '__main__': unittest.main()
