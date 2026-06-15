"""exercise — slide atelier avec steps numérotés + timer."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.text import PP_ALIGN
from theme import (
    SURFACE_100, NAVY_900, YELLOW_400, YELLOW_600,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_ON_NAVY, TEXT_MUTED_NAVY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_KICKER,
)
from helpers import fill_slide_background, add_kicker, add_text, add_rect, add_rounded_rect, disable_shadow


def render(slide, data):
    fill_slide_background(slide, SURFACE_100)

    if data.get("kicker"):
        add_kicker(slide, MARGIN_X, 70, data["kicker"])

    add_text(
        slide, MARGIN_X, 92, SLIDE_W_PT - 2 * MARGIN_X, 80,
        data.get("title", ""),
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=TEXT_PRIMARY, line_spacing=1.08,
    )

    steps = data.get("steps", [])
    timer = data.get("timer", "15:00")
    timer_label = data.get("timer_label", "Atelier en silence concentré")

    # 2 colonnes : 60% steps / 40% timer
    content_top = 200
    content_w = SLIDE_W_PT - 2 * MARGIN_X
    content_h = SLIDE_H_PT - content_top - MARGIN_X

    steps_w = content_w * 0.62
    timer_w = content_w * 0.34
    timer_x = MARGIN_X + steps_w + content_w * 0.04

    # ─── Steps ──
    y = content_top
    step_h = (content_h - 20) / max(len(steps), 1)
    step_h = min(step_h, 60)
    for i, step in enumerate(steps):
        # Numéro
        add_text(
            slide, MARGIN_X, y + 2, 30, 20,
            f"{i+1:02d}", font=FONT_MONO, size=12,
            color=YELLOW_600,
        )
        # Texte
        add_text(
            slide, MARGIN_X + 36, y, steps_w - 36, step_h, str(step),
            font=FONT_BODY, size=SIZE_BODY, color=TEXT_PRIMARY,
            line_spacing=1.5,
        )
        # Ligne sep
        if i < len(steps) - 1:
            sep = add_rect(slide, MARGIN_X, y + step_h - 4, steps_w, 0.5,
                           TEXT_MUTED_NAVY)
            disable_shadow(sep)
        y += step_h

    # ─── Timer card ──
    timer_card_h = 200
    timer_y = content_top
    card = add_rounded_rect(
        slide, timer_x, timer_y, timer_w, timer_card_h,
        NAVY_900, line_color=NAVY_900, line_width=0,
        corner_radius_pt=12,
    )
    disable_shadow(card)

    # Label "Timer"
    add_text(
        slide, timer_x, timer_y + 20, timer_w, 16, "TIMER",
        font=FONT_MONO, size=10, color=TEXT_MUTED_NAVY,
        align=PP_ALIGN.CENTER,
    )

    # Horloge
    add_text(
        slide, timer_x, timer_y + 50, timer_w, 80, timer,
        font=FONT_DISPLAY, size=72, bold=True,
        color=YELLOW_400, align=PP_ALIGN.CENTER, line_spacing=1,
    )

    # Sous-label
    add_text(
        slide, timer_x + 12, timer_y + 140, timer_w - 24, 50, timer_label,
        font=FONT_BODY, size=11, color=TEXT_MUTED_NAVY,
        align=PP_ALIGN.CENTER, line_spacing=1.4,
    )
