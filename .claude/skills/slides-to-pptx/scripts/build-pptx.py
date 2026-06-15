#!/usr/bin/env python3
"""
build-pptx.py — assemble un PPTX 16:9 à partir des PNG capturés.

Usage : python3 build-pptx.py <project-dir>
  <project-dir> doit contenir _capture/slide-NN.png + texts.json
  Sortie : <project-dir>/presentation.pptx
"""

import json
import sys
from pathlib import Path

from pptx import Presentation
from pptx.util import Emu

# Valeurs EMU canoniques PowerPoint 16:9 widescreen.
# Pas Inches(13.333) — Keynote rejette le fichier si on est même 305 EMU
# sous la valeur standard. 12192000 = 13.3333... in exactement.
SLIDE_W_EMU = 12192000  # 13.333 in (16:9)
SLIDE_H_EMU = 6858000   #  7.500 in


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 build-pptx.py <project-dir>", file=sys.stderr)
        return 1

    project_dir = Path(sys.argv[1]).resolve()
    capture_dir = project_dir / "_capture"
    texts_path = capture_dir / "texts.json"
    out_path = project_dir / "presentation.pptx"

    if not texts_path.exists():
        print(f"✗ texts.json introuvable : {texts_path}", file=sys.stderr)
        print(f"  Lancez d'abord la capture (node capture.mjs)", file=sys.stderr)
        return 1

    payload = json.loads(texts_path.read_text(encoding="utf-8"))
    slides_meta = payload["slides"]
    print(f"▸ {len(slides_meta)} slides à assembler en PPTX 16:9")

    prs = Presentation()
    prs.slide_width = Emu(SLIDE_W_EMU)
    prs.slide_height = Emu(SLIDE_H_EMU)

    # Layout "blank" — index 6 dans le template par défaut de python-pptx
    blank_layout = prs.slide_layouts[6]

    for meta in slides_meta:
        png_path = capture_dir / meta["file"]
        if not png_path.exists():
            print(f"  ⚠ image manquante, slide {meta['slide']} ignorée : {png_path.name}")
            continue

        slide = prs.slides.add_slide(blank_layout)

        # Image plein écran (cover) — pas de marge
        slide.shapes.add_picture(
            str(png_path),
            left=0,
            top=0,
            width=prs.slide_width,
            height=prs.slide_height,
        )

        # Notes orateur (champ texte invisible côté présentation)
        text = (meta.get("text") or "").strip()
        if text:
            notes = slide.notes_slide.notes_text_frame
            notes.text = text

        print(f"  · slide {meta['slide']:02d} ajoutée")

    prs.save(out_path)
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"✓ PPTX écrit : {out_path}")
    print(f"  Taille : {size_mb:.1f} Mo · {len(slides_meta)} slides · {SLIDE_W_EMU/914400:.3f} × {SLIDE_H_EMU/914400:.2f} in (16:9)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
