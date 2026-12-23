"""Copies source-assets/photos to public/images/photo in full colour, and makes
the dark navy versions used behind white text in public/images/navy.

Run from the project root with Python, Pillow and NumPy.
"""
from pathlib import Path
from shutil import copy

import numpy as np
from PIL import Image

SOURCE = Path("source-assets/photos")
PHOTO = Path("public/images/photo")
NAVY = Path("public/images/navy")
# Pictures that sit behind white text
DARK = ["detail-enhancement", "water-beading", "foam-side", "headlight", "gloss-panel", "droplet", "studio-front"]

for folder in (PHOTO, NAVY):
    folder.mkdir(parents=True, exist_ok=True)
for path in SOURCE.glob("*.webp"):
    copy(path, PHOTO / path.name)

shadow, light = np.array([5, 13, 29]) / 255, np.array([222, 232, 241]) / 255
for name in DARK:
    colour = np.asarray(Image.open(SOURCE / f"{name}.webp").convert("RGB"), dtype=float) / 255
    grey = colour @ [0.299, 0.587, 0.114]
    # Bright studio shots come down to the exposure of the film stills
    if grey.mean() > 0.26:
        grey = grey ** (np.log(0.26) / np.log(grey.mean()))
    toned = shadow + (light - shadow) * grey[..., None]
    Image.fromarray((np.clip(toned, 0, 1) * 255).astype("uint8")).save(NAVY / f"{name}.webp", quality=84, method=6)
