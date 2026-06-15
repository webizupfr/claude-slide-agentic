"""cover_hero — slide d'ouverture navy + kicker + titre display + 3 stats."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Pt
from theme import (
    NAVY_900, YELLOW_400, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_DISPLAY, SIZE_LEAD, SIZE_KICKER, SIZE_BODY,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs, add_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, NAVY_900)

    # Kicker
    add_kicker(slide, MARGIN_X, 80, data.get("kicker", "Impulsion"),
               on_dark=True, text_color=TEXT_MUTED_NAVY)

    # Titre — possible split avec accent jaune
    title = data.get("title", "")
    accent = data.get("title_accent", "")
    if accent and accent in title:
        before = title.split(accent)[0].rstrip()
        # 2 lignes : titre normal blanc + accent jaune
        paragraphs = [
            {"text": before, "font": FONT_DISPLAY, "size": SIZE_DISPLAY,
             "bold": True, "color": TEXT_ON_NAVY},
            {"text": accent, "font": FONT_DISPLAY, "size": SIZE_DISPLAY,
             "bold": True, "color": YELLOW_400},
        ]
        add_paragraphs(
            slide, MARGIN_X, 130, SLIDE_W_PT - 2 * MARGIN_X, 200,
            paragraphs, line_spacing=1.02, paragraph_space=0,
        )
    else:
        add_text(
            slide, MARGIN_X, 130, SLIDE_W_PT - 2 * MARGIN_X, 200, title,
            font=FONT_DISPLAY, size=SIZE_DISPLAY, bold=True,
            color=TEXT_ON_NAVY, line_spacing=1.02,
        )

    # Lead
    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X, 340, 660, 80, lead,
            font=FONT_BODY, size=SIZE_LEAD, color=TEXT_MUTED_NAVY,
            line_spacing=1.4,
        )

    # Stats — 3 colonnes en bas
    stats = data.get("stats", [])
    if stats:
        # Ligne séparatrice
        sep = add_rect(slide, MARGIN_X, 460, SLIDE_W_PT - 2 * MARGIN_X, 1,
                       TEXT_MUTED_NAVY)
        disable_shadow(sep)

        # 3 stats équidistantes
        n = len(stats)
        avail_w = SLIDE_W_PT - 2 * MARGIN_X
        col_w = avail_w / n
        for i, stat in enumerate(stats):
            left = MARGIN_X + i * col_w
            # Grand chiffre
            add_text(
                slide, left, 472, col_w - 20, 40,
                str(stat.get("num", "")),
                font=FONT_DISPLAY, size=44, bold=True,
                color=YELLOW_400, line_spacing=1,
            )
            # Label
            add_text(
                slide, left, 514, col_w - 20, 24,
                str(stat.get("label", "")),
                font=FONT_BODY, size=SIZE_BODY,
                color=TEXT_MUTED_NAVY,
            )
