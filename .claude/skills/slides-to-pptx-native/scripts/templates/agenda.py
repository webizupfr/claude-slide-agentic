"""agenda — sommaire numéroté."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from theme import (
    SURFACE_50, YELLOW_400, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY, NAVY_900,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, SURFACE_50)

    add_kicker(slide, MARGIN_X, 70, data.get("kicker", "Sommaire"))

    add_text(
        slide, MARGIN_X, 92, SLIDE_W_PT - 2 * MARGIN_X, 70,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    items = data.get("items", [])
    if not items:
        return

    list_top = 180
    row_h = 50
    list_w = SLIDE_W_PT - 2 * MARGIN_X

    for i, item in enumerate(items):
        y = list_top + i * row_h
        is_active = item.get("active", False)

        # Bandeau jaune si actif
        if is_active:
            band = add_rect(slide, MARGIN_X, y + 8, 3, row_h - 22, YELLOW_400)
            disable_shadow(band)

        # Numéro mono
        add_text(
            slide, MARGIN_X + 18, y + 8, 50, 24,
            str(item.get("num", f"{i+1:02d}")),
            font=FONT_MONO, size=SIZE_SMALL,
            color=NAVY_900 if is_active else TEXT_TERTIARY,
        )

        # Titre
        add_text(
            slide, MARGIN_X + 78, y, list_w - 200, 40,
            str(item.get("title", "")),
            font=FONT_DISPLAY, size=22, bold=True,
            color=TEXT_PRIMARY, line_spacing=1.2,
        )

        # Meta (droite)
        meta = item.get("meta", "")
        if meta:
            add_text(
                slide, MARGIN_X + list_w - 100, y + 8, 100, 24, str(meta),
                font=FONT_BODY, size=SIZE_BODY,
                color=TEXT_SECONDARY, align=PP_ALIGN.RIGHT,
            )

        # Ligne de séparation en bas
        sep = add_rect(slide, MARGIN_X, y + row_h - 1, list_w, 0.5,
                       TEXT_TERTIARY)
        disable_shadow(sep)
