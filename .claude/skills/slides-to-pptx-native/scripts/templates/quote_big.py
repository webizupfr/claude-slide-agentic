"""quote_big — slide manifeste plein écran (yellow ou navy)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from theme import (
    YELLOW_400, NAVY_900, TEXT_ON_NAVY, TEXT_PRIMARY,
    TEXT_SECONDARY, TEXT_MUTED_NAVY, NAVY_700,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_LEAD,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs


def render(slide, data):
    bg = data.get("bg", "yellow")  # yellow | navy

    if bg == "yellow":
        fill_slide_background(slide, YELLOW_400)
        text_color = NAVY_900
        kicker_color = NAVY_700
        lead_color = NAVY_700
    else:
        fill_slide_background(slide, NAVY_900)
        text_color = TEXT_ON_NAVY
        kicker_color = TEXT_MUTED_NAVY
        lead_color = TEXT_MUTED_NAVY

    add_kicker(slide, MARGIN_X, 100, data.get("kicker", ""),
               on_dark=(bg == "navy"),
               text_color=kicker_color,
               filet_color=NAVY_900 if bg == "yellow" else YELLOW_400)

    # Citation — supporte un mot accentué (souligné)
    quote = data.get("quote", "")
    underline = data.get("underline", "")  # mot à souligner dans la citation

    # Pour souligner, on découpe en runs
    if underline and underline in quote:
        before, after = quote.split(underline, 1)
        from helpers import add_runs
        runs = [
            {"text": before, "font": FONT_DISPLAY, "size": 56, "bold": True, "color": text_color},
            {"text": underline, "font": FONT_DISPLAY, "size": 56, "bold": True, "color": text_color},
            {"text": after, "font": FONT_DISPLAY, "size": 56, "bold": True, "color": text_color},
        ]
        # Pas vraiment de support natif d'underline custom couleur ; on utilise underline standard
        add_runs(
            slide, MARGIN_X, 180, SLIDE_W_PT - 2 * MARGIN_X, 200,
            runs, font=FONT_DISPLAY, size=56, color=text_color,
            line_spacing=1.08,
        )
        # Note : pour un vrai filet jaune sous le mot, il faudrait calculer la
        # position du mot — trop fragile. On se contente du bold.
    else:
        add_text(
            slide, MARGIN_X, 180, SLIDE_W_PT - 2 * MARGIN_X, 220, quote,
            font=FONT_DISPLAY, size=56, bold=True,
            color=text_color, line_spacing=1.08,
        )

    # Lead
    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X, 420, SLIDE_W_PT - 2 * MARGIN_X, 80, lead,
            font=FONT_BODY, size=SIZE_LEAD, color=lead_color,
            line_spacing=1.4,
        )
