"""cards_grid — grille de 3, 4 ou 6 cartes (value-prop, bento, triangle)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from theme import (
    SURFACE_50, SURFACE_100, NAVY_900, YELLOW_400, NAVY_100,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_H3, SIZE_BODY, SIZE_SMALL, SIZE_KICKER,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, add_rounded_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, SURFACE_50 if not data.get("alt") else SURFACE_100)

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 70, data["kicker"])

    add_text(
        slide, MARGIN_X, 92, SLIDE_W_PT - 2 * MARGIN_X, 80,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    cards = data.get("cards", [])
    if not cards:
        return

    n = len(cards)
    cols = data.get("cols", 3 if n <= 3 else 4 if n == 4 else 3)
    rows = (n + cols - 1) // cols

    grid_top = 200
    grid_left = MARGIN_X
    grid_w = SLIDE_W_PT - 2 * MARGIN_X
    grid_h_max = SLIDE_H_PT - grid_top - MARGIN_X - 60  # 60 = espace callout

    gap = 12
    card_w = (grid_w - gap * (cols - 1)) / cols
    card_h = (grid_h_max - gap * (rows - 1)) / rows

    for i, card in enumerate(cards):
        col = i % cols
        row = i // cols
        x = grid_left + col * (card_w + gap)
        y = grid_top + row * (card_h + gap)

        is_featured = card.get("featured", False)
        bg_color = NAVY_900 if is_featured else SURFACE_50
        border_color = NAVY_900 if is_featured else NAVY_100
        text_color = TEXT_ON_NAVY if is_featured else TEXT_PRIMARY
        body_color = TEXT_MUTED_NAVY if is_featured else TEXT_SECONDARY

        # Carte
        bg = add_rounded_rect(
            slide, x, y, card_w, card_h, bg_color,
            line_color=border_color, line_width=0.75,
            corner_radius_pt=12,
        )
        disable_shadow(bg)

        # Padding interne
        pad = 14
        inner_x = x + pad
        inner_y = y + pad
        inner_w = card_w - 2 * pad
        inner_h = card_h - 2 * pad

        cursor_y = inner_y

        # Numéro / label en haut
        num = card.get("num")
        if num:
            add_text(
                slide, inner_x, cursor_y, inner_w, 14, str(num),
                font=FONT_MONO, size=10,
                color=YELLOW_400 if is_featured else NAVY_900,
            )
            cursor_y += 16

        # Titre
        title = card.get("title", "")
        if title:
            # Titre prend 2 lignes max ≈ 36pt
            title_h = 36 if len(title) > 18 else 22
            add_text(
                slide, inner_x, cursor_y, inner_w, title_h, title,
                font=FONT_DISPLAY, size=14, bold=True,
                color=text_color, line_spacing=1.2,
            )
            cursor_y += title_h + 4

        # Body
        body = card.get("body", "")
        if body:
            remaining_h = inner_h - (cursor_y - inner_y)
            add_text(
                slide, inner_x, cursor_y, inner_w, remaining_h, body,
                font=FONT_BODY, size=10.5, color=body_color,
                line_spacing=1.4,
            )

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
