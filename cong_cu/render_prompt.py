"""render_prompt.py - fill {{VARIABLES}} of a prompt from index.json and print a ready-to-paste prompt.
usage: python render_prompt.py --list
       python render_prompt.py C04 --set TOPIC="..." --set LEVEL=B [--values values.json] [--with-master]"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))


def master():
    t = open(os.path.join(ROOT, '00_nen_tang', '01_luat_chu_dao.md'), encoding='utf-8').read(); m = re.search(r'```\n(.*?)```', t, re.S); return m.group(1).strip() if m else ''


def fill(text, vals):
    for _ in range(4):
        new = re.sub(r'\{\{([A-Z_]+)\}\}', lambda m: str(vals.get(m.group(1), m.group(0))), text)
        if new == text: break
        text = new
    return text


def main(a):
    if not a or a[0] == '--list':
        for p in IDX['prompts']: print(f"{p['id']:4s} {p['title']}  [{', '.join(p['variables'])}]")
        return 0
    pid = a[0]; p = next((x for x in IDX['prompts'] if x['id'] == pid), None)
    if not p: print('unknown prompt', pid, file=sys.stderr); return 3
    vals = {k: v['default'] for k, v in IDX['variables'].items()}
    for i, x in enumerate(a):
        if x == '--values': vals.update(json.load(open(a[i + 1], encoding='utf-8')))
        if x == '--set': k, v = a[i + 1].split('=', 1); vals[k] = v
    out = fill(p['body'], vals)
    if '--with-master' in a: out = fill(master(), vals) + '\n\n---\n\n' + out
    left = sorted(set(re.findall(r'\{\{([A-Z_]+)\}\}', out)))
    if left: print('WARNING unresolved variables: ' + ', '.join(left), file=sys.stderr)
    sys.stdout.reconfigure(encoding='utf-8'); print(out); return 0


if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
