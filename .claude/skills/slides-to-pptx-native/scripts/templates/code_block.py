"""code_block — slide template de prompt (bloc mono navy + filet jaune)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from theme import (
    SURFACE_50, SURFACE_100, NAVY_950, NAVY_900, YELLOW_400,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_MONO, SIZE_SMALL,
)
from helpers import fill_slide_background, add_kicker, add_text, add_paragraphs, add_rect, disable_shadow, pt_to_emu


def render(slide, data):
    bg = data.get("bg", "dark")  # "light" ou "dark"

    if bg == "dark":
        fill_slide_background(slide, NAVY_950)
        title_color = TEXT_ON_NAVY
        kicker_color = TEXT_MUTED_NAVY
        callout_bg = NAVY_900
        callout_text = TEXT_ON_NAVY
    else:
        fill_slide_background(slide, SURFACE_50)
        title_color = TEXT_PRIMARY
        kicker_color = TEXT_SECONDARY
        callout_bg = SURFACE_100
        callout_text = TEXT_PRIMARY

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 60, data["kicker"],
                   on_dark=(bg == "dark"),
                   text_color=kicker_color)

    add_text(
        slide, MARGIN_X, 84, SLIDE_W_PT - 2 * MARGIN_X, 60,
        data.get("title", ""),
        font=FONT_DISPLAY, size=32, bold=True,
        color=title_color, line_spacing=1.08,
    )

    prompt = data.get("prompt", "")
    if not prompt:
        return

    # Bloc prompt
    block_top = 170
    block_left = MARGIN_X
    block_w = SLIDE_W_PT - 2 * MARGIN_X
    block_h = SLIDE_H_PT - block_top - MARGIN_X - (50 if data.get("callout") else 10)

    # Filet jaune à gauche
    filet = add_rect(slide, block_left, block_top, 3, block_h, YELLOW_400)
    disable_shadow(filet)

    # Fond navy 950 (même couleur que slide si bg=dark, mais on garde pour différencier)
    block_bg = add_rect(slide, block_left + 3, block_top, block_w - 3, block_h,
                        NAVY_950 if bg == "dark" else NAVY_950)
    disable_shadow(block_bg)

    # Texte mono — supporte runs avec tag jaune et muted gris italique
    # Format prompt : list de dicts OU string
    if isinstance(prompt, str):
        paragraphs = [{"text": prompt, "color": TEXT_ON_NAVY}]
    else:
        # Liste de runs : on les colle en paragraphes
        paragraphs = []
        for run in prompt:
            paragraphs.append({
                "text": run.get("text", ""),
                "color": _color_from_role(run.get("role")),
                "italic": run.get("role") == "muted",
            })

    # Padding interne du bloc
    pad_x = 18
    pad_y = 14
    text_box = add_paragraphs(
        slide,
        block_left + pad_x + 3, block_top + pad_y,
        block_w - 2 * pad_x - 3, block_h - 2 * pad_y,
        paragraphs,
        font=FONT_MONO, size=SIZE_MONO,
        line_spacing=1.5, paragraph_space=0,
    )

    # Callout optionnel
    callout = data.get("callout")
    if callout:
        callout_y = SLIDE_H_PT - MARGIN_X - 40
        cfilet = add_rect(slide, MARGIN_X, callout_y, 3, 32, YELLOW_400)
        disable_shadow(cfilet)
        cbg = add_rect(slide, MARGIN_X + 3, callout_y, SLIDE_W_PT - 2 * MARGIN_X - 3,
                       32, callout_bg)
        disable_shadow(cbg)
        add_text(
            slide, MARGIN_X + 18, callout_y + 6, SLIDE_W_PT - 2 * MARGIN_X - 30,
            24, callout, font=FONT_BODY, size=SIZE_SMALL, color=callout_text,
            line_spacing=1.4,
        )


def _color_from_role(role):
    """Mapping role → couleur dans un prompt."""
    if role == "tag":
        return YELLOW_400
    if role == "muted":
        return TEXT_MUTED_NAVY
    return TEXT_ON_NAVY
