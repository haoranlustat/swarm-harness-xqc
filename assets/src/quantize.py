"""Shrink rendered PNGs by reducing them to a small palette.

The pages use three inks on paper, so 48 colours keep every edge smooth.
Usage: python3 quantize.py ../hero.png ../principles.png ...
"""
import sys

from PIL import Image

for name in sys.argv[1:]:
    image = Image.open(name).convert("RGB")
    image.quantize(colors=48, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(name, optimize=True)
    print("quantized", name)
