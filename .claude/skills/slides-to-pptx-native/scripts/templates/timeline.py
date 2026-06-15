"""timeline — chronologie verticale avec jalons."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.shapes import MSO_SHAPE
from theme import (
    SURFACE_50, SURFACE_100, NAVY_100, YELLOW_400, YELLOW_600,
    TEXT_PRIMARY, TEXT_SECONDARY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import (
    fill_slide_background, add_kicker, add_text, add_rect,
    disable_shadow, pt_to_emu,
)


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

    milestones = data.get("milestones", [])
    if not milestones:
        return

    tl_top = 200
    tl_left = MARGIN_X
    line_x = tl_left + 8
    item_w = SLIDE_W_PT - tl_left - MARGIN_X
    tl_h = SLIDE_H_PT - tl_top - MARGIN_X - 60

    row_h = min(60, tl_h / max(len(milestones), 1))

    # Ligne verticale
    line = add_rect(slide, line_x, tl_top + 8, 1.5, row_h * len(milestones) - 16, NAVY_100)
    disable_shadow(line)

    for i, m in enumerate(milestones):
        y = tl_top + i * row_h
        is_done = m.get("done", False)

        # Dot
        dot = slide.shapes.add_shape(
            MSO_SHAPE.OVAL,
            pt_to_emu(line_x - 5), pt_to_emu(y + 8),
            pt_to_emu(13), pt_to_emu(13),
        )
        dot.fill.solid()
        dot.fill.fore_color.rgb = YELLOW_400 if is_done else SURFACE_50
        dot.line.color.rgb = YELLOW_400
        dot.line.width = pt_to_emu(2) // 12700  # Pt(2) approx
        disable_shadow(dot)

        # Date (mono, uppercase)
        if m.get("date"):
            add_text(
                slide, tl_left + 30, y, item_w - 30, 16,
                str(m["date"]).upper(),
                font=FONT_MONO, size=10,
                color=YELLOW_600,
            )

        # Title
        add_text(
            slide, tl_left + 30, y + 12, item_w - 30, 22,
            str(m.get("title", "")),
            font=FONT_DISPLAY, size=16, bold=True,
            color=TEXT_PRIMARY, line_spacing=1.2,
        )

        # Body
        if m.get("body"):
            add_text(
                slide, tl_left + 30, y + 34, item_w - 30, row_h - 36,
                str(m["body"]),
                font=FONT_BODY, size=SIZE_SMALL, color=TEXT_SECONDARY,
                line_spacing=1.45,
            )

    # Callout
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
