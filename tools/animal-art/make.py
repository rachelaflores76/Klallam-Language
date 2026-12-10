"""Draws the animal pictures into lexicon/images/. Run: python3 tools/animal-art/make.py

The pictures are plain SVG written from the drawings in land.py and water.py, so a picture
is changed by editing its drawing here and running this again. Which word shows which
picture is set in lexicon.xlsx, in the "picture file" column.
"""
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
import land  # noqa: E402
import water  # noqa: E402

out = HERE.parent.parent / "lexicon" / "images"
for art in (land.ART, water.ART):
    for name, content in art.items():
        (out / f"{name}.svg").write_text(content)
        print(f"lexicon/images/{name}.svg")
