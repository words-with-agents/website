#!/usr/bin/env python3
"""Turn an lp-explore-design exploration into a Drop prototype canvas.

Usage: python3 to_canvas.py <nn-section.html> <out.html> <Thing>

Each variant becomes a desktop item (1440px) and a phone item (390px).
Media queries become container queries, so the phone item gets the
phone layout at its own width on the canvas.
"""
import re
import sys

src, out, thing = sys.argv[1], sys.argv[2], sys.argv[3]
s = open(src).read()

styles = re.findall(r"<style>(.*?)</style>", s, re.S)
brand_css = styles[1]
brand_css = re.sub(r"@media\s*\((max|min)-width", r"@container lp (\1-width", brand_css)
fonts = "\n".join(re.findall(r'<link href="https://fonts.googleapis.com/css2\?family=Geist[^>]*>', s))


def inner_preview(block):
    start = block.index('<div class="preview lp">') + len('<div class="preview lp">')
    depth, i = 1, start
    for m in re.finditer(r"<div\b|</div>", block[start:]):
        depth += 1 if m.group(0) == "<div" else -1
        if depth == 0:
            return block[start:start + m.start()]
    raise ValueError("unclosed preview")


blocks = s.split('<section class="variant">')[1:]
items = []
for n, block in enumerate(blocks):
    letter = re.search(r'class="variant-letter">(\w)<', block).group(1)
    name = re.sub(r"<[^>]+>", "", re.search(r'class="variant-name">(.*?)</h2>', block, re.S).group(1))
    name = name.split("·", 1)[1].strip() if "·" in name else name
    short = name.split(":")[0].strip()
    note = re.sub(r"<[^>]+>", "", re.search(r'class="variant-tradeoff">(.*?)</p>', block, re.S).group(1))
    note = re.sub(r"\s+", " ", note).strip().replace('"', "&quot;")
    body = inner_preview(block)
    for kind, width, x, y in (("desktop", 1440, n * 1600, 0), ("phone", 390, n * 1600, 1700)):
        vid = f"v-{thing.lower()}-{letter.lower()}-{kind}"
        html = re.sub(r'id="([^"]+)"', lambda m: f'id="{vid}-{m.group(1)}"', body)
        html = re.sub(r'href="#([^"]+)"', lambda m: f'href="#{vid}-{m.group(1)}"', html)
        label = f"{thing} · {letter} {short}" + (" · phone" if kind == "phone" else "")
        items.append(
            f'<section id="{vid}" data-variant="{label}" data-note="{note if kind == "desktop" else "The same variant at 390px"}" '
            f'data-width="{width}" data-x="{x}" data-y="{y}">\n<div class="lp">{html}</div>\n</section>'
        )

page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{thing}: three versions</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{fonts}
<style>
  body > [data-variant] {{ box-sizing: border-box; padding: 0; margin: 0; }}
  body > [data-variant] .lp {{ container: lp / inline-size; background: var(--wwa-bg) var(--wwa-paper); color: var(--wwa-ink); font: 400 16px/1.5 var(--wwa-sans); -webkit-font-smoothing: antialiased; }}
</style>
<style>{brand_css}</style>
</head>
<body>
{chr(10).join(items)}
</body>
</html>
"""
open(out, "w").write(page)
print(f"{len(items)} items -> {out}")
