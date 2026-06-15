#!/usr/bin/env python3
"""
build-native.py — assemble un PPTX 16:9 100% éditable à partir d'un deck.json.

Usage :
  python3 build-native.py <deck.json> [output.pptx]

Sortie : <output.pptx> ou <deck>.pptx à côté du deck.json.
"""

import json
import sys
from pathlib import Path

# Permet d'importer theme/helpers/templates en exécution depuis n'importe où
SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from pptx import Presentation
from pptx.util import Emu

from theme import SLIDE_W_EMU, SLIDE_H_EMU
import templates as templates_pkg


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 build-native.py <deck.json> [output.pptx]", file=sys.stderr)
        return 1

    deck_path = Path(sys.argv[1]).resolve()
    if not deck_path.exists():
        print(f"✗ deck.json introuvable : {deck_path}", file=sys.stderr)
        return 1

    if len(sys.argv) >= 3:
        out_path = Path(sys.argv[2]).resolve()
    else:
        # Sortie par défaut : à côté du deck.json, suffixé .pptx
        out_path = deck_path.with_suffix(".pptx")

    deck = json.loads(deck_path.read_text(encoding="utf-8"))
    slides_data = deck.get("slides", [])
    if not slides_data:
        print("✗ Aucune slide dans le deck.json", file=sys.stderr)
        return 1

    print(f"▸ {len(slides_data)} slides à assembler (natif éditable)")
    print(f"  Deck : {deck.get('title', '(sans titre)')}")
    print(f"  Out  : {out_path}")

    prs = Presentation()
    prs.slide_width = Emu(SLIDE_W_EMU)
    prs.slide_height = Emu(SLIDE_H_EMU)
    blank_layout = prs.slide_layouts[6]

    # Métadonnées
    core = prs.core_properties
    if deck.get("title"):
        core.title = deck["title"]
    if deck.get("author"):
        core.author = deck["author"]
    if deck.get("subject"):
        core.subject = deck["subject"]

    errors = []
    for sdata in slides_data:
        n = sdata.get("n", "?")
        tpl = sdata.get("template")
        if not tpl:
            errors.append(f"slide {n}: template manquant")
            continue
        slide = prs.slides.add_slide(blank_layout)

        # Notes orateur depuis 'notes' optionnel
        if sdata.get("notes"):
            slide.notes_slide.notes_text_frame.text = sdata["notes"]

        try:
            templates_pkg.render(tpl, slide, sdata)
            print(f"  · slide {n:>2} → {tpl}")
        except Exception as e:
            errors.append(f"slide {n} ({tpl}): {type(e).__name__}: {e}")
            # On affiche stack pour debug
            import traceback
            traceback.print_exc()

    prs.save(out_path)
    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"✓ PPTX écrit : {out_path}")
    print(f"  Taille : {size_mb:.2f} Mo · {len(slides_data)} slides · 16:9 widescreen")
    if errors:
        print(f"\n⚠ {len(errors)} erreurs :")
        for err in errors:
            print(f"  - {err}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
