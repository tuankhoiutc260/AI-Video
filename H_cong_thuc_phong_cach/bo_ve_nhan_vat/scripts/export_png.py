"""Export transparent PNGs: one full-body figure per character + one head per mood.

Usage (from the folder that holds kit.js, sheet.js, export.html, characters.js):
    python -m http.server 8765            # in one terminal
    python export_png.py --base http://localhost:8765 --out png --moods vui buon tuc_gian

Needs Playwright:  pip install playwright  &&  python -m playwright install chromium
(Ask the user before installing anything.)
"""
import argparse
import asyncio
import pathlib
import re
import unicodedata

from playwright.async_api import async_playwright


def slug(text: str) -> str:
    t = unicodedata.normalize('NFKD', text.replace('Đ', 'D').replace('đ', 'd'))
    t = ''.join(ch for ch in t if not unicodedata.combining(ch))
    return re.sub(r'[^a-z0-9]+', '_', t.lower()).strip('_') or 'char'


async def shot(page, url, path):
    await page.goto(url)
    await page.wait_for_selector('body[data-ready="1"]')
    await page.locator('#out').screenshot(path=str(path), omit_background=True)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--base', default='http://localhost:8765')
    ap.add_argument('--src', default='./characters.js', help='module exporting CHARACTERS, relative to export.html')
    ap.add_argument('--out', default='png')
    ap.add_argument('--scale', default='4')
    ap.add_argument('--moods', nargs='*', help='EMOTIONS keys; default = all')
    a = ap.parse_args()
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        q = f"{a.base}/export.html?src={a.src}&scale={a.scale}"
        await page.goto(q)
        await page.wait_for_selector('body[data-ready="1"]')
        info = await page.evaluate('window.EXPORT_INFO')
        moods = a.moods or info['moods']
        for i, name in enumerate(info['names']):
            s = slug(name)
            await shot(page, f"{q}&i={i}&part=figure", out / f"{s}__toan_than.png")
            for m in moods:
                await shot(page, f"{q}&i={i}&part=head&mood={m}", out / f"{s}__{m}.png")
            print('done', name)
        await browser.close()


if __name__ == '__main__':
    asyncio.run(main())
