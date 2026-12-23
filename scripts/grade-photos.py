"""Turns source-assets/photos into the black-and-silver set in public/images/mono.

Run from the project root with Python, Pillow and NumPy.
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path("public/images/mono")

for path in sorted(Path("source-assets/photos").glob("*.webp")):
    grey = np.asarray(Image.open(path).convert("L"), dtype=float) / 255
    # Bright studio shots come down to the same exposure as the film stills.
    target = 0.26
    mean = grey.mean()
    if mean > target:
        grey = grey ** (np.log(target) / np.log(mean) * 0.92)
    grey = np.clip((grey - 0.5) * 1.08 + 0.49, 0, 1)
    height, width = grey.shape
    y, x = np.mgrid[-1:1:height * 1j, -1:1:width * 1j]
    grey *= 1 - 0.34 * np.clip((x**2 + y**2) / 2, 0, 1)
    # Black in the shadows, a trace of the logo's silver in the highlights
    tint = np.array([0.965, 0.985, 1.0])
    rgb = grey[..., None] * (1 - (1 - tint) * grey[..., None])
    Image.fromarray((rgb * 255).astype("uint8")).save(OUT / path.name, quality=82, method=6)
