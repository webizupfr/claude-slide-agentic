"""cta_closing — slide finale plein écran (yellow ou navy)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from theme import (
    YELLOW_400, NAVY_900, NAVY_700,
    TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_BODY,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs


def render(slide, data):
    bg = data.get("bg", "yellow")

    if bg == "yellow":
        fill_slide_background(slide, YELLOW_400)
        text_color = NAVY_900
        sub_color = NAVY_700
        kicker_color = NAVY_700
    else:
        fill_slide_background(slide, NAVY_900)
        text_color = TEXT_ON_NAVY
        sub_color = TEXT_MUTED_NAVY
        kicker_color = TEXT_MUTED_NAVY

    add_kicker(slide, SLIDE_W_PT / 2 - 80, 80, data.get("kicker", "Mot de la fin"),
               on_dark=(bg == "navy"),
               text_color=kicker_color,
               filet_color=NAVY_900 if bg == "yellow" else YELLOW_400)

    title = data.get("title", "")
    add_text(
        slide, MARGIN_X, 150, SLIDE_W_PT - 2 * MARGIN_X, 160, title,
        font=FONT_DISPLAY, size=52, bold=True,
        color=text_color, align=PP_ALIGN.CENTER, line_spacing=1.05,
    )

    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X + 60, 320, SLIDE_W_PT - 2 * MARGIN_X - 120, 60, lead,
            font=FONT_BODY, size=20, color=sub_color,
            align=PP_ALIGN.CENTER, line_spacing=1.4,
        )

    bullets = data.get("bullets", [])
    if bullets:
        y = 400
        for b in bullets:
            add_text(
                slide, MARGIN_X, y, SLIDE_W_PT - 2 * MARGIN_X, 26,
                f"→  {b}", font=FONT_BODY, size=14, color=sub_color,
                align=PP_ALIGN.CENTER,
            )
            y += 22

    sign = data.get("sign")
    if sign:
        add_text(
            slide, MARGIN_X, SLIDE_H_PT - 60, SLIDE_W_PT - 2 * MARGIN_X, 24, sign,
            font=FONT_BODY, size=12, italic=True, color=sub_color,
            align=PP_ALIGN.CENTER,
        )
