"""Prepares the still pictures from source-assets/photos, with teal props and lights turned
the site's orange:
  public/images/photo  in colour
  public/images/dark   black and white, for use behind white text

Run from the project root with Python, Pillow and NumPy.
"""
from pathlib import Path

import numpy as np
from PIL import Image

SOURCE = Path("source-assets/photos")
PHOTO = Path("public/images/photo")
DARK = Path("public/images/dark")
# Pictures that sit behind white text
BEHIND_TEXT = ["detail-enhancement", "water-beading", "foam-side", "headlight", "gloss-panel", "droplet", "studio-front"]
ORANGE_HUE = round(17 / 360 * 255)


def teal_to_orange(image):
    """Moves teal to orange and calms the blue-green cast it leaves on paint and walls."""
    h, s, v = (np.asarray(c, dtype=float) for c in image.convert("RGB").convert("HSV").split())
    degrees, strength = h / 255 * 360, s / 255
    teal = np.clip((degrees - 155) / 8, 0, 1) * np.clip((198 - degrees) / 6, 0, 1)
    props = teal * np.clip((strength - 0.28) / 0.14, 0, 1)
    # Reflections are paler and bluer than the props. Strong blues, such as the sky, stay.
    cast = np.clip((degrees - 150) / 8, 0, 1) * np.clip((214 - degrees) / 8, 0, 1) * np.clip((0.5 - strength) / 0.12, 0, 1)
    # Faint blue on silver paint and walls becomes neutral.
    blue = 0.75 * np.clip((degrees - 180) / 15, 0, 1) * np.clip((265 - degrees) / 15, 0, 1) * np.clip((0.4 - strength) / 0.12, 0, 1)
    grey = Image.fromarray(np.uint8(np.clip(s * (1 - np.maximum(0.8 * np.maximum(teal, cast), blue)), 0, 255)))
    calm = Image.merge("HSV", (Image.fromarray(np.uint8(h)), grey, Image.fromarray(np.uint8(v)))).convert("RGB")
    orange = Image.merge("HSV", (Image.new("L", image.size, ORANGE_HUE), Image.fromarray(np.uint8(np.clip(s * 1.08, 0, 255))), Image.fromarray(np.uint8(v)))).convert("RGB")
    mix = props[..., None]
    return Image.fromarray(np.uint8(np.asarray(calm) * (1 - mix) + np.asarray(orange) * mix))


def behind_text(image):
    grey = np.asarray(image.convert("RGB"), dtype=float) / 255 @ [0.299, 0.587, 0.114]
    # Bright studio shots come down to the exposure of the film stills
    if grey.mean() > 0.26:
        grey = grey ** (np.log(0.26) / np.log(grey.mean()))
    shadow, light = np.array([11, 11, 12]) / 255, np.array([238, 238, 238]) / 255
    toned = shadow + (light - shadow) * grey[..., None]
    return Image.fromarray(np.uint8(np.clip(toned, 0, 1) * 255))


if __name__ == "__main__":
    for folder in (PHOTO, DARK):
        folder.mkdir(parents=True, exist_ok=True)
    for path in SOURCE.glob("*.webp"):
        teal_to_orange(Image.open(path)).save(PHOTO / path.name, quality=86, method=6)
    for name in BEHIND_TEXT:
        behind_text(Image.open(SOURCE / f"{name}.webp")).save(DARK / f"{name}.webp", quality=84, method=6)
