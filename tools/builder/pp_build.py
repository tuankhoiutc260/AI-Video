# -*- coding: utf-8 -*-
"""Prompt pack builder: writes the folder from pp_core/pp_a/pp_b/pp_c + documents in this file."""
import json, os, re, shutil, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pp_core as C
import pp_a, pp_b, pp_c
ROOT = C.ROOT
TRACKS = {'A': ('A_channel_analysis', 'Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible'), 'B': ('B_skill_design', 'Thiết kế và xây Skill (Bước 7–8.1)'), 'C': ('C_video_production', 'Sản xuất video MỚI (pilot Bước 8.2, 16 bước)')}


def slug(t):
    s = unicodedata.normalize('NFKD', t.replace('đ', 'd').replace('Đ', 'D')).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-zA-Z0-9]+', '_', s).strip('_').lower()[:40]


def w(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8', newline='\n').write(text)


VARS = {v[0]: v for v in C.VARIABLES}


def complete_vars(p):
    """variables table = declared variables + any {{VAR}} actually used in the body (so the table is always complete)."""
    used = re.findall(r'\{\{([A-Z_]+)\}\}', p['body']); out = list(p['variables'])
    for u in used:
        if u not in out: out.append(u)
    p['variables'] = out


def prompt_md(p):
    L = [f"# {p['id']} — {p['title']}\n", f"- **Nhóm:** {TRACKS[p['track']][1]}", f"- **Trước đó:** {p['prev'] or '—'}  ·  **Sau đó:** {p['next'] or '—'}" + (f"  ·  **Cổng chất lượng:** {p['gate']}" if p['gate'] else ''), '',
         f"**Mục tiêu.** {p['goal']}\n", f"**Khi nào dùng.** {p['when']}\n", '## Biến cần điền\n']
    if p['variables']:
        L += ['| Biến | Ý nghĩa | Mặc định/ví dụ |', '|---|---|---|'] + [f"| `{{{{{v}}}}}` | {VARS[v][1]} | {VARS[v][2]} |" for v in p['variables']]
    else: L.append('(không có)')
    L += ['', '## Đầu vào cần có\n'] + [f'- {i}' for i in p['inputs']] + ['', '## Prompt (sao chép nguyên khối)\n', '> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).\n', '````text', p['body'], '````', '', '## Đầu ra\n'] + [f'- {o}' for o in p['outputs']]
    L += ['', '## Tiêu chí hoàn thành\n'] + [f'- [ ] {d}' for d in p['done']] + ['', '## Lỗi thường gặp (đã trải qua)\n'] + [f'- {x}' for x in p['pitfalls']]
    L += ['', '## Chuyển bước\n', f"Chỉ sang `{p['next']}` khi tôi yêu cầu." if p['next'] else 'Kết thúc chuỗi (hoặc quay lại bước phù hợp).']
    return '\n'.join(L) + '\n'


def build():
    for d in ('00_core', 'A_channel_analysis', 'B_skill_design', 'C_video_production', 'D_checklists', 'E_examples'):      # regenerate content folders; tools/ is overwritten in place (a shell may hold it open)
        if os.path.isdir(f'{ROOT}\\{d}'): shutil.rmtree(f'{ROOT}\\{d}')
    # core docs
    w(f'{ROOT}\\00_core\\00_VARIABLES.md', '# 00 — BIẾN DÙNG TRONG CÁC PROMPT\n\nĐiền giá trị trước khi dán prompt (hoặc đặt vào `tools/values.json` rồi dùng `tools/render_prompt.py`). Cột 3 là giá trị đã dùng trong dự án Rich Clips.\n\n| Biến | Ý nghĩa | Giá trị mặc định / ví dụ |\n|---|---|---|\n' + '\n'.join(f'| `{{{{{k}}}}}` | {m} | {d} |' for k, m, d in C.VARIABLES) + '\n')
    w(f'{ROOT}\\00_core\\01_MASTER_RULES.md', C.MASTER); w(f'{ROOT}\\00_core\\02_EVIDENCE_AND_CLASSIFICATION.md', C.EVIDENCE); w(f'{ROOT}\\00_core\\03_ENVIRONMENT_NOTES.md', C.ENV_NOTES)
    w(f'{ROOT}\\00_core\\04_APPROVAL_PROTOCOL.md', C.APPROVAL); w(f'{ROOT}\\00_core\\05_OUTPUT_TEMPLATES.md', C.TEMPLATES)
    index = []
    for p in C.PROMPTS:
        complete_vars(p)
        fn = f"{p['id']}_{slug(p['title'])}.md"; w(f"{ROOT}\\{TRACKS[p['track']][0]}\\{fn}", prompt_md(p)); index.append(dict(id=p['id'], track=p['track'], title=p['title'], file=f"{TRACKS[p['track']][0]}/{fn}", variables=p['variables'], prev=p['prev'], next=p['next'], gate=p['gate'], body=p['body']))
    json.dump({'variables': {k: {'meaning': m, 'default': d} for k, m, d in C.VARIABLES}, 'prompts': index}, open(f'{ROOT}\\index.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return index


if __name__ == '__main__':
    idx = build(); import pp_docs; pp_docs.write_all(ROOT, os.path.dirname(os.path.abspath(__file__))); print(len(idx), 'prompts written')
