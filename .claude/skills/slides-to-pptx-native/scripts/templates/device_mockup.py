"""device_mockup — frame device (macbook ou iphone) avec écran placeholder + features liste."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from theme import (
    SURFACE_50, SURFACE_100, NAVY_900, NAVY_700, YELLOW_400,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY, TEXT_ON_NAVY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import (
    fill_slide_background, add_kicker, add_text, add_rect, add_rounded_rect,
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

    device = data.get("device", "macbook")
    features = data.get("features", [])

    content_top = 200
    content_h = SLIDE_H_PT - content_top - MARGIN_X - 20
    left_w = (SLIDE_W_PT - 2 * MARGIN_X) * 0.5
    right_x = MARGIN_X + left_w + 24
    right_w = (SLIDE_W_PT - 2 * MARGIN_X) - left_w - 24

    # ─── Frame device ──
    if device == "iphone":
        frame_w = 200
        frame_h = min(content_h, 380)
        frame_x = MARGIN_X + (left_w - frame_w) / 2
        frame_y = content_top + (content_h - frame_h) / 2

        # Frame (rounded rect)
        frame = add_rounded_rect(
            slide, frame_x, frame_y, frame_w, frame_h,
            NAVY_900, line_color=NAVY_900, line_width=0,
            corner_radius_pt=24,
        )
        disable_shadow(frame)

        # Notch
        notch = add_rounded_rect(
            slide, frame_x + frame_w/2 - 36, frame_y + 12, 72, 16,
            NAVY_900, line_color=NAVY_900, line_width=0, corner_radius_pt=8,
        )
        disable_shadow(notch)

        # Écran
        screen = add_rounded_rect(
            slide, frame_x + 8, frame_y + 8, frame_w - 16, frame_h - 16,
            SURFACE_50, line_color=NAVY_900, line_width=0, corner_radius_pt=18,
        )
        disable_shadow(screen)

    else:  # macbook (par défaut)
        frame_w = min(left_w, 360)
        frame_h = frame_w * 0.62
        frame_x = MARGIN_X + (left_w - frame_w) / 2
        frame_y = content_top + (content_h - frame_h - 16) / 2

        # Frame supérieur (écran)
        frame = add_rounded_rect(
            slide, frame_x, frame_y, frame_w, frame_h,
            NAVY_900, line_color=NAVY_900, line_width=0,
            corner_radius_pt=8,
        )
        disable_shadow(frame)

        # Écran
        screen = add_rect(
            slide, frame_x + 12, frame_y + 12, frame_w - 24, frame_h - 24,
            SURFACE_50,
        )
        disable_shadow(screen)

        # Pied
        foot = add_rect(slide, frame_x + frame_w/2 - 30, frame_y + frame_h, 60, 4, NAVY_700)
        disable_shadow(foot)

    # Placeholder texte dans l'écran
    screen_title = data.get("screen_title", "Aperçu produit")
    screen_body = data.get("screen_body", "Capture à venir")
    add_text(
        slide,
        frame_x + 30, frame_y + frame_h / 2 - 20,
        frame_w - 60, 40,
        f"{screen_title}\n{screen_body}",
        font=FONT_MONO, size=10, color=TEXT_TERTIARY,
        align=PP_ALIGN.CENTER, line_spacing=1.6,
    )

    # ─── Features liste droite ──
    y = content_top
    feature_h = min(60, content_h / max(len(features), 1))
    for f in features:
        # Bullet dot
        dot = slide.shapes.add_shape(
            MSO_SHAPE.OVAL,
            pt_to_emu(right_x), pt_to_emu(y + 10),
            pt_to_emu(8), pt_to_emu(8),
        )
        dot.fill.solid()
        dot.fill.fore_color.rgb = YELLOW_400
        dot.line.fill.background()
        disable_shadow(dot)

        # Titre
        add_text(
            slide, right_x + 20, y, right_w - 20, 24,
            str(f.get("title", "")),
            font=FONT_DISPLAY, size=15, bold=True,
            color=TEXT_PRIMARY,
        )
        # Body
        if f.get("body"):
            add_text(
                slide, right_x + 20, y + 24, right_w - 20, feature_h - 28,
                str(f["body"]),
                font=FONT_BODY, size=SIZE_SMALL, color=TEXT_SECONDARY,
                line_spacing=1.45,
            )
        y += feature_h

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
