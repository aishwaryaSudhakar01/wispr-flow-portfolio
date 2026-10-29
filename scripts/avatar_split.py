import sys
import numpy as np
from PIL import Image

PHONE = (66, 252, 186, 356)
PIVOT = (191, 268)


def seam_y(x):
    if 165 <= x <= 217:
        return 288.0
    if x < 165:
        return 262.0 + max(0.0, 26.0 * (1 - (165 - x) / 18.0))
    return 262.0 + max(0.0, 26.0 * (1 - (x - 217) / 18.0))


def split(name):
    im = np.array(Image.open(f"/app/frontend/public/avatar/{name}.png").convert("RGBA"))
    a = im[..., 3].astype(float) / 255.0
    h, w = a.shape
    yy, xx = np.mgrid[0:h, 0:w]
    seam = np.array([seam_y(x) for x in range(w)])[None, :]
    hf = np.clip((seam - yy) / 10.0 + 0.5, 0, 1)
    rgb = im[..., :3].astype(int)
    r, b, mx = rgb[..., 0], rgb[..., 2], rgb.max(2)
    hair = (mx < 175) & ((r - b) >= 6) & (r < 200)
    box = (xx >= PHONE[0]) & (xx <= PHONE[2]) & (yy >= PHONE[1]) & (yy <= PHONE[3])
    front = box & ~hair

    head = im.copy()
    head[..., 3] = (a * hf * 255).astype(np.uint8)
    body = im.copy()
    body[..., 3] = (a * (yy > seam - 12) * 255).astype(np.uint8)
    phone = im.copy()
    phone[..., 3] = np.where(front, im[..., 3], 0).astype(np.uint8)
    for k, arr in (("head", head), ("body", body), ("front", phone)):
        Image.fromarray(arr).save(f"/app/frontend/public/avatar/{name}-{k}.png")

    prev = Image.new("RGBA", (w * 2, h // 2), (254, 255, 238, 255))
    for i, ang in enumerate([-2.5, 2.5]):
        c = Image.new("RGBA", (w, h), (254, 255, 238, 255))
        c.alpha_composite(Image.fromarray(body))
        c.alpha_composite(Image.fromarray(head).rotate(ang, center=PIVOT, resample=Image.BICUBIC))
        c.alpha_composite(Image.fromarray(phone))
        prev.paste(c.crop((0, 0, w, h // 2)), (i * w, 0))
    prev.convert("RGB").save(f"/app/scripts/avatar_src/{name}-prev3.jpg")


if __name__ == "__main__":
    for n in sys.argv[1:]:
        split(n)
