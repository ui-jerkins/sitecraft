#!/usr/bin/env python3
"""Render HTML files at several widths, report overflow and loaded fonts, save screenshots.

Usage:
  python3 render_check.py --out shots/ --widths 1320,390 directions/direction-a.html directions/direction-b.html
  python3 render_check.py --font-css localfonts.css ...   # serve local @font-face rules instead of Google Fonts

Needs: pip install playwright (and a Chromium: `playwright install chromium`, or pass --chrome /usr/bin/google-chrome).
"""
import argparse
import asyncio
import pathlib


async def run(args):
    from playwright.async_api import async_playwright

    font_css = pathlib.Path(args.font_css).read_text() if args.font_css else None
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        launch = {'executable_path': args.chrome} if args.chrome else {}
        browser = await p.chromium.launch(**launch)
        for width in [int(w) for w in args.widths.split(',')]:
            page = await browser.new_page(viewport={'width': width, 'height': 900})
            if font_css:
                await page.route('**/fonts.googleapis.com/**',
                                 lambda r: r.fulfill(status=200, content_type='text/css', body=font_css))
                await page.route('**/fonts.gstatic.com/**', lambda r: r.abort())
            for f in args.files:
                path = pathlib.Path(f).resolve()
                await page.goto(path.as_uri())
                await page.wait_for_timeout(800)
                await page.evaluate('document.fonts.ready')
                overflow = await page.evaluate('document.documentElement.scrollWidth > window.innerWidth')
                fonts = await page.evaluate(
                    "[...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))].join(', ')")
                shot = out / f"{path.stem}-{width}.png"
                await page.screenshot(path=str(shot), full_page=True)
                print(f"{path.name} @ {width}px: {'OVERFLOW' if overflow else 'no overflow'}; "
                      f"fonts loaded: {fonts or 'none (fallback fonts!)'}; screenshot: {shot}")
            await page.close()
        await browser.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('--out', default='shots')
    ap.add_argument('--widths', default='1320,390')
    ap.add_argument('--font-css')
    ap.add_argument('--chrome', help='path to a Chrome/Chromium executable')
    asyncio.run(run(ap.parse_args()))


if __name__ == '__main__':
    main()
