"""content_text — slide texte structuré (titre + body + optionnel callout)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from theme import (
    SURFACE_50, SURFACE_100, YELLOW_400, NAVY_900, NAVY_100,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_ON_NAVY,
    FONT_DISPLAY, FONT_BODY,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_H3, SIZE_LEAD, SIZE_BODY,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs, add_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, SURFACE_50 if not data.get("alt") else SURFACE_100)

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 70, data["kicker"])

    # Titre
    add_text(
        slide, MARGIN_X, 92, SLIDE_W_PT - 2 * MARGIN_X, 80,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    y = 200

    # Lead
    lead = data.get("lead")
    if lead:
        add_text(
            slide, MARGIN_X, y, SLIDE_W_PT - 2 * MARGIN_X, 60, lead,
            font=FONT_BODY, size=SIZE_LEAD, color=TEXT_SECONDARY,
            line_spacing=1.4,
        )
        y += 70

    # Bullets / sections
    sections = data.get("sections", [])
    for sec in sections:
        if isinstance(sec, str):
            add_text(
                slide, MARGIN_X, y, SLIDE_W_PT - 2 * MARGIN_X, 30, sec,
                font=FONT_BODY, size=SIZE_BODY, color=TEXT_PRIMARY,
            )
            y += 28
        elif isinstance(sec, dict):
            if sec.get("h3"):
                add_text(
                    slide, MARGIN_X, y, SLIDE_W_PT - 2 * MARGIN_X, 28,
                    sec["h3"], font=FONT_DISPLAY, size=SIZE_H3,
                    bold=True, color=TEXT_PRIMARY,
                )
                y += 30
            if sec.get("body"):
                add_text(
                    slide, MARGIN_X, y, SLIDE_W_PT - 2 * MARGIN_X, 60,
                    sec["body"], font=FONT_BODY, size=SIZE_BODY,
                    color=TEXT_SECONDARY, line_spacing=1.5,
                )
                y += 50
            if sec.get("bullets"):
                for b in sec["bullets"]:
                    add_text(
                        slide, MARGIN_X + 16, y, SLIDE_W_PT - 2 * MARGIN_X - 16, 24,
                        f"→  {b}", font=FONT_BODY, size=SIZE_BODY,
                        color=TEXT_PRIMARY, line_spacing=1.5,
                    )
                    y += 24
            y += 8

    # Callout (cartouche éditorial)
    callout = data.get("callout")
    if callout:
        callout_h = 56
        # Y placé en bas si pas explicite
        callout_y = max(y + 16, SLIDE_H_PT - MARGIN_X - callout_h - 10)
        # Filet jaune
        filet = add_rect(slide, MARGIN_X, callout_y, 3, callout_h, YELLOW_400)
        disable_shadow(filet)
        # Fond gris léger
        bg = add_rect(slide, MARGIN_X + 3, callout_y, SLIDE_W_PT - 2 * MARGIN_X - 3,
                      callout_h, SURFACE_100)
        disable_shadow(bg)
        # Texte
        add_text(
            slide, MARGIN_X + 18, callout_y + 10, SLIDE_W_PT - 2 * MARGIN_X - 30,
            callout_h - 20, callout,
            font=FONT_BODY, size=SIZE_BODY, color=TEXT_PRIMARY,
            line_spacing=1.45,
        )
