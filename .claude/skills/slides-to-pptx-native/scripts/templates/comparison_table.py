"""comparison_table — tableau comparatif avec header navy."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Pt
from theme import (
    SURFACE_50, SURFACE_100, NAVY_900, YELLOW_400,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_KICKER, SIZE_SMALL,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, disable_shadow, pt_to_emu


def render(slide, data):
    fill_slide_background(slide, SURFACE_50)

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 70, data["kicker"])

    add_text(
        slide, MARGIN_X, 92, SLIDE_W_PT - 2 * MARGIN_X, 80,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    headers = data.get("headers", [])
    rows = data.get("rows", [])
    if not headers or not rows:
        return

    table_top = 200
    table_w = SLIDE_W_PT - 2 * MARGIN_X
    n_cols = len(headers)

    # Largeurs custom optionnelles
    col_widths = data.get("col_widths")
    if col_widths and len(col_widths) == n_cols:
        total = sum(col_widths)
        col_widths_pt = [w / total * table_w for w in col_widths]
    else:
        col_widths_pt = [table_w / n_cols] * n_cols

    # Calcul hauteur de ligne en fonction du contenu visible
    available_h = SLIDE_H_PT - table_top - MARGIN_X - 60
    header_h = 30
    n_rows = len(rows)
    # Hauteur ligne min 24, max selon espace
    row_h = max(22, min(48, (available_h - header_h) / max(n_rows, 1)))

    # ─── Header (fond navy) ──
    header_bg = add_rect(slide, MARGIN_X, table_top, table_w, header_h, NAVY_900)
    disable_shadow(header_bg)
    x = MARGIN_X
    for i, h in enumerate(headers):
        add_text(
            slide, x + 10, table_top + 8, col_widths_pt[i] - 20, header_h - 8,
            str(h).upper(), font=FONT_BODY, size=SIZE_KICKER, bold=True,
            color=TEXT_MUTED_NAVY,
        )
        x += col_widths_pt[i]

    # ─── Rows ──
    y = table_top + header_h
    for ri, row in enumerate(rows):
        # Fond alterné
        if ri % 2 == 1:
            row_bg = add_rect(slide, MARGIN_X, y, table_w, row_h, SURFACE_100)
            disable_shadow(row_bg)
        x = MARGIN_X
        for ci, cell in enumerate(row):
            is_first = (ci == 0)
            add_text(
                slide, x + 10, y + 5, col_widths_pt[ci] - 20, row_h - 10,
                str(cell),
                font=FONT_DISPLAY if is_first else FONT_BODY,
                size=12 if is_first else SIZE_SMALL,
                bold=is_first,
                color=NAVY_900 if is_first else TEXT_SECONDARY,
                line_spacing=1.3,
                anchor=MSO_ANCHOR.TOP,
            )
            x += col_widths_pt[ci]
        # Ligne de séparation
        if ri < len(rows) - 1:
            sep = add_rect(slide, MARGIN_X, y + row_h, table_w, 0.5,
                           TEXT_MUTED_NAVY)
            disable_shadow(sep)
        y += row_h

    # Callout optionnel
    callout = data.get("callout")
    if callout:
        callout_y = SLIDE_H_PT - MARGIN_X - 50
        filet = add_rect(slide, MARGIN_X, callout_y, 3, 40, YELLOW_400)
        disable_shadow(filet)
        bg = add_rect(slide, MARGIN_X + 3, callout_y, SLIDE_W_PT - 2 * MARGIN_X - 3,
                      40, SURFACE_100)
        disable_shadow(bg)
        add_text(
            slide, MARGIN_X + 18, callout_y + 8, SLIDE_W_PT - 2 * MARGIN_X - 30,
            32, callout, font=FONT_BODY, size=SIZE_SMALL, color=TEXT_PRIMARY,
            line_spacing=1.4,
        )
