"""OG image + touch icon for The Chime: brass chime bars on walnut, bottle green ground. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("CHIME_OUT", "/home/claude/chime")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
GREEN, INK, BRASS, WALNUT, MUTED, DARK = (11, 28, 24), (232, 240, 226), (230, 184, 79), (96, 56, 30), (155, 179, 165), (60, 34, 16)
W, Hh = 1200, 630
im = Image.new("RGB", (W, Hh), GREEN); d = ImageDraw.Draw(im)
d.rounded_rectangle([650, 70, 1150, 560], 26, fill=WALNUT)
def bar(d, x, y, w, h):
    stops = [(0, (141, 101, 28)), (.26, (247, 220, 144)), (.52, (226, 178, 70)), (.84, (168, 120, 32)), (1, (125, 87, 22))]
    for i in range(w):
        p = i / (w - 1)
        for (a, ca), (b, cb) in zip(stops, stops[1:]):
            if a <= p <= b:
                q = (p - a) / (b - a); col = tuple(int(u + (v - u) * q) for u, v in zip(ca, cb)); break
        inset = 6 if i in (0, w - 1) else 3 if i in (1, w - 2) else 0
        d.line([x + i, y + inset, x + i, y + h - inset], fill=col)
d.line([680, 126, 1120, 126], fill=(242, 223, 184), width=4)
for k, n in enumerate("CDEFGABC"):
    x = 684 + k * 55; h = 410 - k * 26
    bar(d, x, 104, 46, h)
    d.ellipse([x + 17, 118, x + 29, 130], fill=DARK)
    d.text((x + 23, 104 + h - 28), n, font=T("limelight-latin-400-normal", 26), fill=DARK, anchor="mm")
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
mono = T("ibm-plex-mono-latin-600-normal", 22)
d.text((60, 72), "COLD.FYI DEEP DIVE NO. 29", font=mono, fill=MUTED)
d.text((54, 130), "The", font=T("limelight-latin-400-normal", 130), fill=INK)
d.text((52, 280), "Chime", font=T("limelight-latin-400-normal", 164), fill=BRASS)
d.text((60, 536), "CHIME.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=mono, fill=MUTED)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), (14, 42, 36)); dd = ImageDraw.Draw(ic)
dd.rounded_rectangle([18, 26, 162, 40], 7, fill=WALNUT)
for x, h in ((34, 120), (77, 96), (120, 72)): bar(dd, x, 36, 28, h)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
