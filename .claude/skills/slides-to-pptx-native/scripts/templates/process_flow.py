"""process_flow — 3 à 5 étapes horizontales avec flèches."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from theme import (
    SURFACE_50, YELLOW_400, NAVY_900,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, disable_shadow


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

    steps = data.get("steps", [])
    if not steps:
        return

    n = len(steps)
    flow_top = 230
    flow_w = SLIDE_W_PT - 2 * MARGIN_X
    arrow_w = 24
    step_w = (flow_w - (n - 1) * arrow_w) / n

    for i, step in enumerate(steps):
        x = MARGIN_X + i * (step_w + arrow_w)

        # Grand numéro / lettre jaune
        add_text(
            slide, x, flow_top, step_w, 60,
            str(step.get("num", f"{i+1:02d}")),
            font=FONT_DISPLAY, size=44, bold=True,
            color=YELLOW_400, line_spacing=1,
        )

        # Titre étape
        add_text(
            slide, x, flow_top + 70, step_w, 30,
            str(step.get("title", "")),
            font=FONT_DISPLAY, size=18, bold=True,
            color=TEXT_PRIMARY, line_spacing=1.2,
        )

        # Body
        body = step.get("body", "")
        if body:
            add_text(
                slide, x, flow_top + 105, step_w, 100, body,
                font=FONT_BODY, size=SIZE_SMALL, color=TEXT_SECONDARY,
                line_spacing=1.45,
            )

        # Meta (durée, badge)
        meta = step.get("meta")
        if meta:
            add_text(
                slide, x, flow_top + 210, step_w, 16, str(meta),
                font=FONT_BODY, size=10, color=TEXT_TERTIARY,
                italic=True,
            )

        # Flèche → entre étapes
        if i < n - 1:
            arrow_x = x + step_w + 4
            add_text(
                slide, arrow_x, flow_top + 12, arrow_w, 40, "→",
                font=FONT_DISPLAY, size=24, bold=True,
                color=YELLOW_400, align=PP_ALIGN.CENTER,
            )

    # Callout optionnel
    callout = data.get("callout")
    if callout:
        callout_y = SLIDE_H_PT - MARGIN_X - 50
        filet = add_rect(slide, MARGIN_X, callout_y, 3, 40, YELLOW_400)
        disable_shadow(filet)
        from theme import SURFACE_100
        bg = add_rect(slide, MARGIN_X + 3, callout_y, SLIDE_W_PT - 2 * MARGIN_X - 3,
                      40, SURFACE_100)
        disable_shadow(bg)
        add_text(
            slide, MARGIN_X + 18, callout_y + 8, SLIDE_W_PT - 2 * MARGIN_X - 30,
            32, callout, font=FONT_BODY, size=SIZE_SMALL, color=TEXT_PRIMARY,
            line_spacing=1.4,
        )
