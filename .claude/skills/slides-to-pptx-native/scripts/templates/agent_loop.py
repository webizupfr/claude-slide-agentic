"""agent_loop — 4 nodes en cercle avec liste descriptive (version PPTX simplifiée statique)."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from theme import (
    SURFACE_50, SURFACE_100, NAVY_900, NAVY_100, NAVY_200, YELLOW_400, YELLOW_600,
    TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY,
    FONT_DISPLAY, FONT_BODY, FONT_MONO,
    SLIDE_W_PT, SLIDE_H_PT, MARGIN_X,
    SIZE_H1, SIZE_BODY, SIZE_SMALL,
)
from helpers import (
    fill_slide_background, add_kicker, add_text, add_rect, add_rounded_rect,
    disable_shadow, pt_to_emu,
)


# Positions des 4 nodes (espace SVG 400×400 mappé sur l'aire de gauche)
NODE_REL = [
    (0.5, 0.12),  # top
    (0.88, 0.5),  # right
    (0.5, 0.88),  # bottom
    (0.12, 0.5),  # left
]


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

    nodes = (data.get("nodes") or [])[:4]
    if not nodes:
        return

    # Layout 2 colonnes : svg-like à gauche, liste à droite
    content_top = 200
    content_h = SLIDE_H_PT - content_top - MARGIN_X
    left_w = (SLIDE_W_PT - 2 * MARGIN_X) * 0.42
    list_w = (SLIDE_W_PT - 2 * MARGIN_X) * 0.5
    list_x = MARGIN_X + left_w + (SLIDE_W_PT - 2 * MARGIN_X) * 0.08

    # ─── Cercle central + nodes ──
    canvas_x = MARGIN_X
    canvas_y = content_top
    canvas_size = min(left_w, content_h - 20)
    cx = canvas_x + canvas_size / 2
    cy = canvas_y + canvas_size / 2
    radius = canvas_size * 0.36
    node_r = canvas_size * 0.11  # rayon node

    # Anneau en pointillé (cercle gris)
    ring = slide.shapes.add_shape(
        MSO_SHAPE.OVAL,
        pt_to_emu(cx - radius), pt_to_emu(cy - radius),
        pt_to_emu(radius * 2), pt_to_emu(radius * 2),
    )
    ring.fill.background()
    ring.line.color.rgb = NAVY_200
    ring.line.width = pt_to_emu(1.5) // 12700
    disable_shadow(ring)

    # Label central optionnel
    center_label = data.get("center_label")
    if center_label:
        add_text(
            slide, cx - 80, cy - 10, 160, 20, str(center_label),
            font=FONT_DISPLAY, size=11, bold=True,
            color=TEXT_SECONDARY, align=PP_ALIGN.CENTER,
        )

    # 4 nodes positionnés
    for i, n in enumerate(nodes):
        rel = NODE_REL[i]
        nx = canvas_x + canvas_size * rel[0]
        ny = canvas_y + canvas_size * rel[1]
        is_featured = n.get("featured", False)

        node = slide.shapes.add_shape(
            MSO_SHAPE.OVAL,
            pt_to_emu(nx - node_r), pt_to_emu(ny - node_r),
            pt_to_emu(node_r * 2), pt_to_emu(node_r * 2),
        )
        node.fill.solid()
        node.fill.fore_color.rgb = YELLOW_400 if is_featured else SURFACE_50
        node.line.color.rgb = NAVY_900
        node.line.width = pt_to_emu(1.5) // 12700
        disable_shadow(node)

        # Numéro
        add_text(
            slide, nx - node_r, ny - node_r * 0.6, node_r * 2, 12,
            f"{i+1:02d}",
            font=FONT_MONO, size=9, color=TEXT_TERTIARY,
            align=PP_ALIGN.CENTER,
        )
        # Titre node
        add_text(
            slide, nx - node_r, ny - 4, node_r * 2, 18,
            str(n.get("title", "")),
            font=FONT_DISPLAY, size=11, bold=True,
            color=NAVY_900, align=PP_ALIGN.CENTER,
        )

    # ─── Liste droite ──
    y = content_top
    step_h = min(60, content_h / max(len(nodes), 1))
    for i, n in enumerate(nodes):
        # Numéro
        add_text(
            slide, list_x, y + 2, 30, 18, f"{i+1:02d}",
            font=FONT_MONO, size=12, color=YELLOW_600,
        )
        # Titre
        add_text(
            slide, list_x + 36, y, list_w - 36, 22,
            str(n.get("title", "")),
            font=FONT_DISPLAY, size=15, bold=True,
            color=TEXT_PRIMARY,
        )
        # Body
        if n.get("body"):
            add_text(
                slide, list_x + 36, y + 22, list_w - 36, step_h - 26,
                str(n["body"]),
                font=FONT_BODY, size=SIZE_SMALL, color=TEXT_SECONDARY,
                line_spacing=1.45,
            )

        # Ligne sep
        if i < len(nodes) - 1:
            sep = add_rect(slide, list_x, y + step_h - 6, list_w, 0.5, NAVY_100)
            disable_shadow(sep)
        y += step_h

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
