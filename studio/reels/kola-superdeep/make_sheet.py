"""Build the labeled contact sheet from the final encoded MP4."""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
MP4 = HERE / "KolaSuperdeep_DO_NOT_OPEN_720x1280.mp4"
OUT = HERE / "kola-superdeep-contact-sheet.jpg"

SHOTS = [
    (0.6, "01  HOOK / DO NOT OPEN"),
    (2.9, "02  STEEL LID / DESCENT"),
    (4.6, "03  DEPTH GAUGE"),
    (6.5, "04  12,262 m DEEPEST"),
    (8.1, "05  EVEREST COMPARISON"),
    (12.1, "06  22 YEARS / 1970-1992"),
    (15.2, "07  HEAT 350 C"),
    (18.8, "08  ROCK LIKE PLASTIC"),
    (21.2, "09  DRILL BROKE"),
    (23.3, "10  SEALED FOREVER"),
    (25.6, "11  WOULD YOU OPEN IT?"),
    (29.6, "12  COMMENT PACK CTA"),
]

COLS = 4
TW, TH = 324, 576
LABEL_H = 40
HEADER_H = 118
PAD = 10

FONT_B = "C:/Windows/Fonts/arialbd.ttf"
FONT_R = "C:/Windows/Fonts/arial.ttf"
f_title = ImageFont.truetype(FONT_B, 40)
f_sub = ImageFont.truetype(FONT_R, 22)
f_lab = ImageFont.truetype(FONT_B, 19)

rows = (len(SHOTS) + COLS - 1) // COLS
W = COLS * TW + (COLS + 1) * PAD
H = HEADER_H + rows * (TH + LABEL_H) + (rows + 1) * PAD + 30

sheet = Image.new("RGB", (W, H), (10, 12, 18))
d = ImageDraw.Draw(sheet)
d.text((PAD + 4, 16), "KOLA SUPERDEEP BOREHOLE - DO NOT OPEN THIS", font=f_title, fill=(255, 216, 77))
d.text((PAD + 6, 66), "720x1280 @ 30fps  -  31.76s  -  Kokoro am_michael acted VO  -  Whisper-aligned 2-4 word captions  -  -14 LUFS master", font=f_sub, fill=(210, 220, 235))
d.line((PAD + 4, 100, W - PAD - 4, 100), fill=(255, 216, 77), width=3)

with tempfile.TemporaryDirectory() as td:
    for i, (t, label) in enumerate(SHOTS):
        fp = Path(td) / f"s{i:02d}.jpg"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t), "-i", str(MP4),
                       "-frames:v", "1", "-q:v", "2", str(fp)], check=True)
        im = Image.open(fp).convert("RGB").resize((TW, TH), Image.LANCZOS)
        r, c = divmod(i, COLS)
        x = PAD + c * (TW + PAD)
        y = HEADER_H + PAD + r * (TH + LABEL_H + PAD)
        sheet.paste(im, (x, y))
        # label bar
        d.rectangle((x, y + TH, x + TW, y + TH + LABEL_H), fill=(16, 18, 26))
        d.rectangle((x, y + TH, x + 6, y + TH + LABEL_H), fill=(255, 210, 74))
        d.text((x + 16, y + TH + LABEL_H / 2), label, font=f_lab, fill=(255, 255, 255), anchor="lm")
        d.rectangle((x, y, x + TW - 1, y + TH + LABEL_H - 1), outline=(60, 66, 80), width=2)

sheet.save(OUT, quality=92)
print("wrote", OUT, sheet.size)
