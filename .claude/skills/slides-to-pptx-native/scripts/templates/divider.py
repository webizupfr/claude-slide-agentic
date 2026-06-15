"""divider — séparateur de section avec n° géant jaune + titre."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from pptx.util import Pt
from theme import (
    NAVY_900, YELLOW_400, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, MARGIN_X, MARGIN_Y,
    SIZE_DISPLAY, SIZE_LEAD, SIZE_HUGE,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs, add_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, NAVY_900)

    # Kicker en haut centré
    add_kicker(slide, MARGIN_X, 80, data.get("kicker", "Module"),
               on_dark=True, text_color=TEXT_MUTED_NAVY)

    # Grand numéro
    num = data.get("num", "01")
    add_text(
        slide, MARGIN_X, 110, SLIDE_W_PT - 2 * MARGIN_X, 200, str(num),
        font=FONT_DISPLAY, size=SIZE_HUGE, bold=True,
        color=YELLOW_400, line_spacing=0.95,
    )

    # Titre
    title = data.get("title", "")
    add_text(
        slide, MARGIN_X, 320, SLIDE_W_PT - 2 * MARGIN_X, 80, title,
        font=FONT_DISPLAY, size=SIZE_DISPLAY, bold=True,
        color=TEXT_ON_NAVY, line_spacing=1.02,
    )

    # Lead
    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X, 410, 720, 60, lead,
            font=FONT_BODY, size=SIZE_LEAD, color=TEXT_MUTED_NAVY,
            line_spacing=1.4,
        )

    # Meta tags (3 pills)
    tags = data.get("tags", [])
    if tags:
        x = MARGIN_X
        for tag in tags:
            txt = str(tag)
            # Estimer largeur : ~7pt par caractère + padding 24
            w = len(txt) * 7 + 24
            pill = add_rect(slide, x, 490, w, 22, NAVY_900,
                            line_color=TEXT_MUTED_NAVY, line_width=0.75)
            disable_shadow(pill)
            add_text(
                slide, x + 10, 493, w - 20, 18, txt,
                font=FONT_BODY, size=10.5, color=TEXT_MUTED_NAVY,
                align=PP_ALIGN.LEFT,
            )
            x += w + 8
