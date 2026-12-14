"""Shrink rendered PNGs by reducing them to a 256-colour palette.

Octree quantization keeps the terminal colours true, which median cut does
not. Usage: python3 quantize.py ../hero.png ../principles.png ...
"""
import sys

from PIL import Image

for name in sys.argv[1:]:
    image = Image.open(name).convert("RGB")
    image.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(name, optimize=True)
    print("quantized", name)
