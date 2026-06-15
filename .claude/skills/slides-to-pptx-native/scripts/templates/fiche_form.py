"""fiche_form — fiche-engagement avec lignes à remplir."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from theme import (
    SURFACE_50, YELLOW_400, YELLOW_600, NAVY_100,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_LEAD,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, SURFACE_50)

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 60, data["kicker"])

    add_text(
        slide, MARGIN_X, 82, SLIDE_W_PT - 2 * MARGIN_X, 60,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X, 150, SLIDE_W_PT - 2 * MARGIN_X, 40, lead,
            font=FONT_BODY, size=14, color=TEXT_SECONDARY,
            line_spacing=1.4,
        )

    items = data.get("items", [])
    if not items:
        return

    list_top = 210
    list_w = SLIDE_W_PT - 2 * MARGIN_X
    row_h = (SLIDE_H_PT - list_top - MARGIN_X) / max(len(items), 1)
    row_h = min(row_h, 38)

    for i, item in enumerate(items):
        y = list_top + i * row_h

        # Numéro mono
        add_text(
            slide, MARGIN_X, y + 6, 30, 20, f"{i+1:02d}",
            font=FONT_MONO, size=12, color=YELLOW_600,
        )

        # Label
        add_text(
            slide, MARGIN_X + 38, y + 4, list_w - 38 - 220, 24, str(item),
            font=FONT_BODY, size=13, color=TEXT_PRIMARY,
        )

        # Ligne en pointillés à droite (espace à remplir)
        line_x = MARGIN_X + list_w - 220
        line = add_rect(slide, line_x, y + 18, 220, 0.75, TEXT_TERTIARY)
        disable_shadow(line)
