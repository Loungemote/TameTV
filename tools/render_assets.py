#!/usr/bin/env python3
"""Renders the site's images from the app repo and 1.6.3 creative assets.

v163: exports the 1.6.3 TV artwork, raw phone captures, cropped feature visuals into
assets/img/v163/, and renders the unframed 1.6.3 Remote screen (780 x 1688, no PRO
badges) into assets/img/screens/remote.webp using Chrome via header-and-search/render.mjs.

og: renders the 1200 x 630 social sharing image (assets/img/og.jpg) using the English
hero h1_line1 / h1_line2 copy and the 1.6.3 remote screen.

    python3 tools/render_assets.py [path/to/app-repo [v163] [screens] [icons] [og]]

Needs PyYAML, Pillow, and Node + Chrome (or Playwright for legacy `screens`).
The app repo defaults to ../TameTV.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml
from PIL import Image

SITE = Path(__file__).resolve().parents[1]
APP = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else SITE.parent / "TameTV"
PREVIEW = SITE.parent / "TameTV-Featuring-Preview"
PIPELINE = APP / "docs" / "app-store" / "screenshots"
CREATIVE = APP / "docs" / "app-store" / "creative-1.6.3"
RENDER_MJS = APP / "docs" / "app-store" / "header-and-search" / "render.mjs"
IMG = SITE / "assets" / "img"
ICON_PNG = APP / "ios" / "Loungemote" / "Resources" / "Assets.xcassets" / "AppIcon.appiconset" / "AppIcon.png"

# Legacy 1.5.0 subpage screens still referenced on secondary pages (remote.webp is superseded by 1.6.3 in v163()).
SCREENS = ("remote", "touchpad", "talk", "keyboard", "lock-screen", "quiet-ads", "tune-up", "after-cleanup")

TV_NAMES = {
    "Living Room TV": "OLED TV",
    "OLED TV": "4K",
    "Bedroom TV": "4K TV",
    "Office TV": "HD TV",
    "4K TV": "4K",
    "HD TV": "HD",
}

SHOT_JS = """
const { chromium } = require('playwright');
(async () => {
  const [src, out, w, h] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  await page.goto(src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out });
  await browser.close();
})();
"""


def node_env():
    env = dict(os.environ)
    if "NODE_PATH" not in env:
        env["NODE_PATH"] = subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()
    return env


def capture_html(html_text, out_png, width, height, dpr=1):
    """Captures an HTML document to PNG via render.mjs (Chrome DevTools) or Playwright fallback."""
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        doc = tmp_dir / "page.html"
        doc.write_text(html_text, encoding="utf-8")
        if RENDER_MJS.is_file():
            boxes = tmp_dir / "boxes.json"
            jobs = tmp_dir / "jobs.json"
            jobs.write_text(json.dumps([
                dict(src=str(doc), out=str(out_png), dpr=dpr, width=width, height=height, boxes=str(boxes))
            ]), encoding="utf-8")
            subprocess.run(["node", str(RENDER_MJS), "--capture", str(jobs)], check=True)
        else:
            shot = tmp_dir / "shot.js"
            shot.write_text(SHOT_JS, encoding="utf-8")
            subprocess.run(
                ["node", str(shot), doc.as_uri(), str(out_png), str(width * dpr), str(height * dpr)],
                check=True,
                env=node_env(),
            )


def v163():
    """Exports authentic 1.6.3 WebP assets into assets/img/v163/ and updates assets/img/screens/remote.webp."""
    out = IMG / "v163"
    out.mkdir(parents=True, exist_ok=True)
    (IMG / "screens").mkdir(parents=True, exist_ok=True)

    # 1. Live TV stage backdrops (1280 x 720, 16:9)
    for src_name, dst_name in (
        ("road.png", "tv-road.webp"),
        ("cosmos.png", "tv-cosmos.webp"),
        ("alpine.png", "tv-alpine.webp"),
    ):
        im = Image.open(CREATIVE / "art" / src_name).convert("RGB").resize((1280, 720), Image.LANCZOS)
        im.save(out / dst_name, "WEBP", quality=86, method=6)
        print(f"assets/img/v163/{dst_name}", im.size)

    # 2. Atmospheric room backdrop (clean living room without baked-in text, 1600w)
    room = Image.open(CREATIVE / "art" / "room.png").convert("RGB")
    rw = 1600
    rh = round(room.height * (rw / room.width))
    room = room.resize((rw, rh), Image.LANCZOS)
    room.save(out / "room-backdrop.webp", "WEBP", quality=85, method=6)
    print("assets/img/v163/room-backdrop.webp", room.size)

    # 3. Real raw 1.6.3 phone captures (780w, aspect preserved)
    for src_name, dst_name in (
        ("apps.png", "apps-screen.webp"),
        ("cast.png", "cast-screen.webp"),
        ("after.png", "grandparent-screen.webp"),
    ):
        im = Image.open(PREVIEW / src_name).convert("RGB")
        tw = 780
        th = round(im.height * (tw / im.width))
        im = im.resize((tw, th), Image.LANCZOS)
        im.save(out / dst_name, "WEBP", quality=86, method=6)
        print(f"assets/img/v163/{dst_name}", im.size)

    # 4. Clean crops below the App Store headline (y=612..2868 of 1320x2868 -> 780x1333)
    aligned = CREATIVE / ".build" / "aligned" / "iphone" / "en-US"
    for src_name, dst_name in (
        ("05-type.png", "type-visual.webp"),
        ("06-swipe.png", "swipe-visual.webp"),
        ("07-lock.png", "lock-visual.webp"),
        ("08-box.png", "box-visual.webp"),
    ):
        im = Image.open(aligned / src_name).convert("RGB").crop((0, 612, 1320, 2868))
        tw = 780
        th = round(im.height * (tw / im.width))
        im = im.resize((tw, th), Image.LANCZOS)
        im.save(out / dst_name, "WEBP", quality=86, method=6)
        print(f"assets/img/v163/{dst_name}", im.size)

    # 5. Crisp unframed 1.6.3 Remote screen (780 x 1688, zero PRO pills) for _remotes/ and og.jpg
    src_html = (CREATIVE / ".build" / "iphone-en-US-01-remote.html").read_text(encoding="utf-8")
    override = """
<style>
main { background: #0c0f15 !important; }
.phone { padding: 0 !important; width: 390px !important; height: 844px !important; border-radius: 0 !important; box-shadow: none !important; }
.phone:before { display: none !important; }
.phone .display { width: 390px !important; height: 844px !important; border-radius: 0 !important; }
.phone .display:after { display: none !important; }
.tag { display: none !important; }
</style>
<script>
m.className = '';
m.innerHTML = phone(remote(false));
m.dataset.box = 'ready';
</script>
"""
    with tempfile.TemporaryDirectory() as tmp:
        out_png = Path(tmp) / "remote-163.png"
        capture_html(src_html.replace("</body>", override + "</body>"), out_png, 390, 844, dpr=2)
        im = Image.open(out_png).convert("RGB")
        assert im.size == (780, 1688), im.size
        im.save(IMG / "screens" / "remote.webp", "WEBP", quality=86, method=6)
        print("assets/img/screens/remote.webp", im.size)


def after_cleanup(p):
    """The check after a TV cleanup (AfterCleanupView.swift in the app repo), from the board "AfterClean"."""
    red_row = '<div style="border-radius: 20px; padding: 14px; background: rgba(255,107,99,0.07);'
    tick_svg = ('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3DD68C" stroke-width="2.6" '
                'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>')

    def build(platform):
        style, h = p.board("AfterClean")
        h = p.cut(h, '<span style="height: 32px; padding: 0 12px; border-radius: 16px;', "</div>\n<h1")
        h = p.text_of(h, "After a TV cleanup", "After a TV Cleanup")
        h = p.swap(h, '<p style="margin: 6px 0 0; font-size: 15px; line-height: 20px; color: #A3A9B6">2 things need fixing. '
                      'The rest still works.</p>',
                   '<div style="margin: 14px 0 0; font-size: 20px; line-height: 25px; font-weight: 700">2 things to fix</div>'
                   '<div style="margin: 3px 0 0; font-size: 15px; line-height: 20px; color: #A3A9B6">⟪Living Room TV⟫ · Google TV</div>')
        first = h.index(red_row)
        second = h.index(red_row, first + 1)
        end = h.index('<div style="border-radius: 20px; background: rgba(255,255,255,0.055);', second)
        h = h[:first] + h[second:end] + h[first:second] + h[end:]
        h = p.swap(h, "border-radius: 12px; background: rgba(255,255,255,0.10); font-size: 14px; font-weight: 600;",
                   "border-radius: 18px; background: rgba(255,107,99,0.14); color: #FF8C85; font-size: 15px; font-weight: 600;", 2)
        h = h.replace("width: 36px; height: 36px; flex: none; border-radius: 11px;",
                      "width: 36px; height: 36px; flex: none; border-radius: 18px;")
        h = p.cut(h, '<div style="height: 1px; margin-left: 44px; background: rgba(255,255,255,0.08)"></div>\n<div style="min-height: 52px; '
                     f'padding: 0 14px; display: flex; align-items: center; gap: 12px">{tick_svg}<span style="flex: 1; font-size: 15px">Wakes up from your phone',
                  "\n</div>\n</div>")
        tick = ('<span aria-hidden="true" style="width: 26px; height: 26px; flex: none; border-radius: 13px; background: rgba(61,214,140,0.15); '
                'display: flex; align-items: center; justify-content: center"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" '
                'stroke="#3DD68C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>')
        h = h.replace(f'{tick_svg}<span style="flex: 1; font-size: 15px">', tick + '<span style="flex: 1; font-size: 17px">')
        h = h.replace("margin-left: 44px; background: rgba(255,255,255,0.08)", "margin-left: 52px; background: rgba(255,255,255,0.08)")
        lock = p.svg('<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 13, 2)
        h = p.swap(h, '\n<div style="flex: 1"></div>',
                   '\n<div style="margin-top: 16px; display: flex; justify-content: center; align-items: center; gap: 5px; font-size: 13px; '
                   f'line-height: 18px; color: #8B91A0">{lock}TameTV only looks. It changes nothing on the TV.</div>\n<div style="flex: 1"></div>')
        refresh = p.svg('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4.5V11h-6.5"/>', 19, 2.2)
        h = p.swap(h, ">Check Again</button>", f">{refresh}Check Again</button>")
        h = p.swap(h, "color: #2A1404; font-size: 17px; font-weight: 600;",
                   "color: #2A1404; font-size: 17px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px;")
        assert "Wakes up" not in h and "Sony" not in h
        return style, h

    return build


PRO_MARK = re.compile(r'<span aria-hidden="true" style="position: absolute;[^"]*">PRO</span>')


def without_pro(build):
    """A screen builder that draws the screen without PRO marks: the site shows none."""
    def web(platform):
        style, h = build(platform)
        h = PRO_MARK.sub("", h)
        assert ">PRO<" not in h
        return style, h

    return web


def screens():
    sys.path.insert(0, str(PIPELINE))
    import l10n  # noqa: E402
    import screens as pipeline  # noqa: E402

    store_names = l10n.names

    def site_names(locale):
        names = dict(store_names(locale))
        names.update(TV_NAMES)
        return names

    l10n.names = site_names
    pipeline.SCREENS.setdefault("after-cleanup", after_cleanup(pipeline))
    for name in SCREENS:
        pipeline.SCREENS[name] = without_pro(pipeline.SCREENS[name])
    pipeline.DEVICES["web"] = (390, 844, 2, "ios")
    with tempfile.TemporaryDirectory() as tmp:
        pipeline.CAPTURES = Path(tmp) / "captures"
        pipeline.WORK = Path(tmp) / "work"
        pipeline.render([pipeline.build("en-US", "web", name) for name in SCREENS])
        for name in SCREENS:
            img = Image.open(pipeline.CAPTURES / "en-US" / "web" / f"{name}.png").convert("RGB")
            assert img.size == (780, 1688), img.size
            img.save(IMG / "screens" / f"{name}.webp", "WEBP", quality=84, method=6)
            print(f"assets/img/screens/{name}.webp")


def icons():
    icon = Image.open(ICON_PNG).convert("RGB")
    for size, name in ((180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")):
        icon.resize((size, size), Image.LANCZOS).save(IMG / name, optimize=True)
    icon.resize((256, 256), Image.LANCZOS).save(IMG / "app-icon.webp", "WEBP", quality=92, method=6)
    icon.save(SITE / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("icons")


def og():
    """The social sharing image, 1200 x 630, featuring the 1.6.3 headline and 1.6.3 remote screen."""
    hero = yaml.safe_load((SITE / "_data" / "home" / "en.yml").read_text(encoding="utf-8"))["hero"]
    h1_line1 = hero.get("h1_line1") or hero.get("h1", "Your phone.")
    h1_line2 = hero.get("h1_line2", "")
    title_html = (
        f'<span class="og-l1">{h1_line1}</span><span class="og-l2">{h1_line2}</span>'
        if h1_line2
        else h1_line1
    )
    font_uri = (SITE / "assets" / "fonts" / "InterVariable.woff2").as_uri()
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<style>
@font-face {{
  font-family: "Inter Var";
  src: url("{font_uri}") format("woff2");
  font-weight: 100 900;
  font-display: block;
}}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1200px; height: 630px; overflow: hidden;
  background: #07080c; color: #fafafa;
  font-family: "Inter Var", -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
}}
.og-glow {{
  position: absolute; inset: 0;
  background:
    radial-gradient(560px 460px at 930px 380px, rgba(248, 124, 53, 0.30), transparent 72%),
    radial-gradient(760px 460px at 0 0, rgba(255, 154, 61, 0.14), transparent 70%);
}}
.og-copy {{
  position: absolute; left: 82px; top: 0; bottom: 0; width: 620px;
  display: flex; flex-direction: column; justify-content: center;
}}
.og-brand {{
  display: flex; align-items: center; gap: 14px;
  font-size: 30px; font-weight: 700; letter-spacing: -0.02em;
}}
.og-brand img {{ width: 52px; height: 52px; border-radius: 12px; }}
.og-copy h1 {{
  margin-top: 32px; font-size: 76px; font-weight: 780;
  line-height: 1.05; letter-spacing: -0.036em;
}}
.og-l1 {{ display: block; color: #fafafa; }}
.og-l2 {{
  display: block;
  background: linear-gradient(180deg, #ffcf91, #ff8a34 86%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}}
.og-copy p {{
  margin-top: 24px; color: #b4bac8; font-size: 25px; line-height: 1.38;
}}
.og-phone {{
  position: absolute; left: 760px; top: 48px;
  width: 368px; padding: 10px; border-radius: 52px;
  background: #0c0e14;
  box-shadow: 0 0 0 1px rgba(255,255,255,0.16), 0 32px 60px rgba(0,0,0,0.65);
}}
.og-screen {{
  position: relative; border-radius: 42px; overflow: hidden;
  background: #0c0f15;
}}
.og-screen img {{ display: block; width: 100%; height: auto; }}
.og-island {{
  position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
  width: 96px; height: 27px; border-radius: 20px; background: #020204;
}}
</style></head><body data-box="ready">
<div class="og-glow"></div>
<div class="og-copy">
  <span class="og-brand"><img src="{(IMG / 'app-icon.webp').as_uri()}" alt="">TameTV</span>
  <h1>{title_html}</h1>
  <p>{hero['sub']}</p>
</div>
<div class="og-phone"><div class="og-screen">
  <img src="{(IMG / 'screens' / 'remote.webp').as_uri()}" alt=""><span class="og-island"></span>
</div></div>
</body></html>"""
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "og.png"
        capture_html(page, png, 1200, 630, dpr=1)
        img = Image.open(png).convert("RGB")
        assert img.size == (1200, 630), img.size
        img.save(IMG / "og.jpg", "JPEG", quality=90, optimize=True, progressive=True)
    print("assets/img/og.jpg", (IMG / "og.jpg").stat().st_size // 1024, "KB")


if __name__ == "__main__":
    (IMG / "screens").mkdir(parents=True, exist_ok=True)
    only = sys.argv[2:] or ["v163", "icons", "og"]
    if "screens" in only:
        screens()
    if "v163" in only:
        v163()
    if "icons" in only:
        icons()
    if "og" in only:
        og()
