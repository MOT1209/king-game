"""Dev helper: compose labelled contact sheets from sprites with Pillow."""
import numpy as np
from PIL import Image, ImageDraw


def to_pil(spr, scale=1):
    arr = (np.clip(spr, 0.0, 1.0) * 255.0 + 0.5).astype(np.uint8)
    img = Image.fromarray(arr, "RGBA")
    if scale != 1:
        img = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    return img


def contact_sheet(named_sprites, path, cols=10, scale=4, pad=6, bg=(22, 24, 32),
                  label_h=12, show_labels=True):
    """named_sprites: list of (label, sprite). Saves a PNG."""
    cell = 16 * scale
    lab = label_h if show_labels else 0
    rows = (len(named_sprites) + cols - 1) // cols
    w = cols * (cell + pad) + pad
    h = rows * (cell + lab + pad) + pad
    img = Image.new("RGB", (w, h), bg)
    draw = ImageDraw.Draw(img)
    for i, (name, spr) in enumerate(named_sprites):
        cx = pad + (i % cols) * (cell + pad)
        cy = pad + (i // cols) * (cell + lab + pad)
        if spr is not None:
            img.paste(to_pil(spr, scale), (cx, cy), to_pil(spr, scale))
        if show_labels:
            draw.text((cx + 1, cy + cell + 1), name[:26], fill=(210, 214, 224))
    img.save(path)
    return path


def zoom_sheet(sprites, path, scale=12, pad=8, bg=(22, 24, 32)):
    """Big unlabeled grid (for close inspection)."""
    return contact_sheet(sprites, path, cols=min(len(sprites), 8), scale=scale,
                         pad=pad, bg=bg, show_labels=False)
