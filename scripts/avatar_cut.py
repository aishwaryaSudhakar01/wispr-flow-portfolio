import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np


def cutout(src, dst):
    im = np.array(Image.open(src).convert("RGB")).astype(int)
    mx = im.max(2); mn = im.min(2)
    bg = ((mx > 150) & ((mx - mn) < 22)).astype(np.uint8) * 255
    m = Image.new("L", (bg.shape[1], bg.shape[0])); m.putdata(bg.flatten().tolist()); h, w = bg.shape
    seeds = [(x, 0) for x in range(0, w, 6)] + [(x, h - 1) for x in range(0, w, 6)] + [(0, y) for y in range(0, h, 6)] + [(w - 1, y) for y in range(0, h, 6)]
    for s in seeds:
        if m.getpixel(s) == 255:
            ImageDraw.floodfill(m, s, 128)
    mask = np.array(m) == 128
    mask = np.array(Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))) > 0
    a = np.where(mask, 0, 255).astype(np.uint8)
    Image.fromarray(np.dstack([im.astype(np.uint8), a]), "RGBA").crop((180, 60, 848, 1252)).resize((501, 894), Image.LANCZOS).save(dst)


if __name__ == "__main__":
    cutout(sys.argv[1], sys.argv[2])
    im = Image.open(sys.argv[2])
    bg = Image.new("RGBA", im.size, (31, 74, 64, 255)); bg.alpha_composite(im)
    c = bg.crop((0, 0, 400, 480)).resize((800, 960)); d = ImageDraw.Draw(c)
    for x in range(0, 400, 20):
        d.line([(x * 2, 0), (x * 2, 960)], fill=(255, 0, 0) if x % 100 == 0 else (255, 255, 0))
    for y in range(0, 480, 20):
        d.line([(0, y * 2), (800, y * 2)], fill=(255, 0, 0) if y % 100 == 0 else (255, 255, 0))
    c.convert("RGB").save("/tmp/fb/grid.jpg")
