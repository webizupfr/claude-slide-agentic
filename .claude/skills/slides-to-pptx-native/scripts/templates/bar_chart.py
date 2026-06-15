"""bar_chart — barres horizontales avec valeurs."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from theme import (
    SURFACE_50, SURFACE_100, NAVY_900, YELLOW_400,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, add_rounded_rect, disable_shadow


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

    bars = data.get("data", [])
    unit = data.get("unit", "")
    if not bars:
        return

    chart_top = 200
    chart_w = SLIDE_W_PT - 2 * MARGIN_X
    chart_h = SLIDE_H_PT - chart_top - MARGIN_X - 60  # 60 = espace callout

    label_w = 180
    value_w = 110
    track_w = chart_w - label_w - value_w - 32
    row_h = min(36, chart_h / max(len(bars), 1) - 8)
    gap = 12

    max_val = max((float(b.get("value", 0)) for b in bars), default=1)

    y = chart_top
    for b in bars:
        val = float(b.get("value", 0))
        pct = val / max_val if max_val else 0
        is_featured = b.get("featured", False)

        # Label (droit)
        add_text(
            slide, MARGIN_X, y + (row_h - 16) / 2, label_w, 20,
            str(b.get("label", "")),
            font=FONT_BODY, size=12, color=TEXT_PRIMARY,
            align=PP_ALIGN.RIGHT,
        )

        # Track (fond gris)
        track_x = MARGIN_X + label_w + 16
        track = add_rounded_rect(
            slide, track_x, y, track_w, row_h,
            SURFACE_100, line_color=None, line_width=0, corner_radius_pt=6,
        )
        disable_shadow(track)

        # Fill (barre pleine)
        fill_w = max(track_w * pct, 4)
        fill_color = YELLOW_400 if is_featured else NAVY_900
        fill = add_rounded_rect(
            slide, track_x, y, fill_w, row_h,
            fill_color, line_color=None, line_width=0, corner_radius_pt=6,
        )
        disable_shadow(fill)

        # Valeur (gauche-aligné après le track)
        value_str = f"{b.get('value', '')} {unit}".strip()
        add_text(
            slide, track_x + track_w + 16, y + (row_h - 18) / 2, value_w, 22,
            value_str,
            font=FONT_DISPLAY, size=16, bold=True,
            color=NAVY_900,
        )

        y += row_h + gap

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
