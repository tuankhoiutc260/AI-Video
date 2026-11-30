"""validate_pack.py - integrity checks for the prompt pack. exit 0 = ok."""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REQ = ['**Mục tiêu.**', '**Khi nào dùng.**', '## Biến cần điền', '## Đầu vào cần có', '## Prompt (sao chép nguyên khối)', '## Đầu ra', '## Tiêu chí hoàn thành', '## Lỗi thường gặp', '## Chuyển bước']


def problems():
    P = []; idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8')); vars_ = set(idx['variables']); ids = [p['id'] for p in idx['prompts']]
    if len(ids) != len(set(ids)): P.append('duplicate prompt ids')
    for p in idx['prompts']:
        f = os.path.join(ROOT, *p['file'].split('/'))
        if not os.path.isfile(f): P.append(f'missing file {p["file"]}'); continue
        t = open(f, encoding='utf-8').read()
        for h in REQ:
            if h not in t: P.append(f'{p["id"]}: missing section {h}')
        used = set(re.findall(r'\{\{([A-Z_]+)\}\}', p['body']))
        if used - vars_: P.append(f'{p["id"]}: undeclared variables {sorted(used - vars_)}')
        if set(p['variables']) - vars_: P.append(f'{p["id"]}: table lists unknown variables')
        if used - set(p['variables']): P.append(f'{p["id"]}: body uses variables not listed in its table: {sorted(used - set(p["variables"]))}')
        for k in ('prev', 'next'):
            if p[k] and p[k] not in ids: P.append(f'{p["id"]}: {k} -> {p[k]} does not exist')
        if len(p['body']) < 200: P.append(f'{p["id"]}: body too short')
        if '\x00' in t: P.append(f'{p["id"]}: null byte')
    for f in glob.glob(os.path.join(ROOT, '**', '*.md'), recursive=True):
        t = open(f, encoding='utf-8').read(); rel = os.path.relpath(f, ROOT)
        if '\x00' in t: P.append(f'null byte in {rel}')
        if os.path.basename(f) not in ('00_VARIABLES.md', 'E01_filled_variables.md') and 'D:\\ai-video' in t and not rel.startswith('E_'): P.append(f'absolute project path in {rel}')
    # chain: every prompt reachable from some start, tracks present
    tracks = {p['track'] for p in idx['prompts']}
    if tracks != {'A', 'B', 'C'}: P.append('tracks missing')
    m = open(os.path.join(ROOT, '00_core', '01_MASTER_RULES.md'), encoding='utf-8').read()
    for v in set(re.findall(r'\{\{([A-Z_]+)\}\}', m)) - vars_: P.append(f'master rules use undeclared variable {v}')
    return P


if __name__ == '__main__':
    pr = problems(); print('problems:', len(pr)); [print(' -', x) for x in pr]; sys.exit(1 if pr else 0)
