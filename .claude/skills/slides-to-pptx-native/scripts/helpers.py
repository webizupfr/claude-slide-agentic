"""
helpers.py — utilitaires partagés pour construire les slides en primitives PowerPoint.
"""

from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Pt, Emu
from pptx.oxml.ns import qn
from lxml import etree

from theme import (
    pt_to_emu, FONT_BODY, FONT_DISPLAY, FONT_MONO,
    TEXT_PRIMARY, TEXT_SECONDARY, NAVY_900, YELLOW_400,
    SIZE_BODY, SIZE_KICKER, SIZE_H1,
    MARGIN_X, MARGIN_Y, SLIDE_W_PT, SLIDE_H_PT,
)


# ─── Texte ──────────────────────────────────────────────────────────────────
def add_text(slide, left_pt, top_pt, width_pt, height_pt, text,
             font=FONT_BODY, size=SIZE_BODY, bold=False, italic=False,
             color=TEXT_PRIMARY, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
             line_spacing=1.45):
    """Ajoute une zone de texte basique. Retourne la shape."""
    shape = slide.shapes.add_textbox(
        pt_to_emu(left_pt), pt_to_emu(top_pt),
        pt_to_emu(width_pt), pt_to_emu(height_pt),
    )
    tf = shape.text_frame
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    tf.word_wrap = True
    tf.vertical_anchor = anchor

    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = line_spacing
    run = p.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return shape


def add_paragraphs(slide, left_pt, top_pt, width_pt, height_pt, paragraphs,
                   font=FONT_BODY, size=SIZE_BODY, color=TEXT_PRIMARY,
                   align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
                   line_spacing=1.45, paragraph_space=4):
    """
    Ajoute une zone multi-paragraphes.
    `paragraphs` : list[str] ou list[dict] avec {text, bold, italic, color, size}.
    """
    shape = slide.shapes.add_textbox(
        pt_to_emu(left_pt), pt_to_emu(top_pt),
        pt_to_emu(width_pt), pt_to_emu(height_pt),
    )
    tf = shape.text_frame
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    tf.word_wrap = True
    tf.vertical_anchor = anchor

    for i, para in enumerate(paragraphs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        if paragraph_space and i > 0:
            p.space_before = Pt(paragraph_space)

        if isinstance(para, str):
            run = p.add_run()
            run.text = para
            run.font.name = font
            run.font.size = Pt(size)
            run.font.color.rgb = color
        elif isinstance(para, dict):
            run = p.add_run()
            run.text = para.get("text", "")
            run.font.name = para.get("font", font)
            run.font.size = Pt(para.get("size", size))
            run.font.bold = para.get("bold", False)
            run.font.italic = para.get("italic", False)
            run.font.color.rgb = para.get("color", color)
    return shape


def add_runs(slide, left_pt, top_pt, width_pt, height_pt, runs,
             font=FONT_BODY, size=SIZE_BODY, color=TEXT_PRIMARY,
             align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, line_spacing=1.45):
    """
    Ajoute une zone texte avec plusieurs runs sur le même paragraphe
    (utile pour les accents colorés inline).
    `runs` : list[str] ou list[dict] avec {text, bold, color, size, font}.
    """
    shape = slide.shapes.add_textbox(
        pt_to_emu(left_pt), pt_to_emu(top_pt),
        pt_to_emu(width_pt), pt_to_emu(height_pt),
    )
    tf = shape.text_frame
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    tf.word_wrap = True
    tf.vertical_anchor = anchor

    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = line_spacing

    for r in runs:
        run = p.add_run()
        if isinstance(r, str):
            run.text = r
            run.font.name = font
            run.font.size = Pt(size)
            run.font.color.rgb = color
        else:
            run.text = r.get("text", "")
            run.font.name = r.get("font", font)
            run.font.size = Pt(r.get("size", size))
            run.font.bold = r.get("bold", False)
            run.font.italic = r.get("italic", False)
            run.font.color.rgb = r.get("color", color)
    return shape


# ─── Formes ──────────────────────────────────────────────────────────────────
def add_rect(slide, left_pt, top_pt, width_pt, height_pt, fill_color,
             line_color=None, line_width=0):
    """Ajoute un rectangle plein (utile pour fonds, cartes, filets)."""
    shape = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE,
        pt_to_emu(left_pt), pt_to_emu(top_pt),
        pt_to_emu(width_pt), pt_to_emu(height_pt),
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if line_color is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = line_color
        shape.line.width = Pt(line_width)
    shape.shadow.inherit = False  # désactive l'ombre par défaut OOXML
    return shape


def add_rounded_rect(slide, left_pt, top_pt, width_pt, height_pt, fill_color,
                     line_color=None, line_width=0, corner_radius_pt=8):
    """Rectangle à coins arrondis."""
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE,
        pt_to_emu(left_pt), pt_to_emu(top_pt),
        pt_to_emu(width_pt), pt_to_emu(height_pt),
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if line_color is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = line_color
        shape.line.width = Pt(line_width)
    shape.shadow.inherit = False
    # adjust the corner radius : 0..1 (proportionnel)
    # 8pt sur ~40pt hauteur = ratio 0.2
    try:
        adj = shape.adjustments
        adj[0] = max(0, min(0.5, corner_radius_pt / min(width_pt, height_pt)))
    except Exception:
        pass
    return shape


def disable_shadow(shape):
    """Force l'absence d'ombre sur une shape (sinon python-pptx hérite du master)."""
    sp = shape._element
    spPr = sp.find(qn("p:spPr"))
    if spPr is None:
        return
    # Retire toute liste d'effets existante
    for eff in spPr.findall(qn("a:effectLst")):
        spPr.remove(eff)
    # Ajoute un effectLst vide pour neutraliser
    effectLst = etree.SubElement(spPr, qn("a:effectLst"))


def fill_slide_background(slide, color):
    """Peint le fond entier de la slide avec une couleur unie."""
    bg = add_rect(slide, 0, 0, SLIDE_W_PT, SLIDE_H_PT, color)
    disable_shadow(bg)
    # Place en arrière-plan
    sp = bg._element
    sp.getparent().remove(sp)
    slide.shapes._spTree.insert(2, sp)
    return bg


# ─── Patterns Impulsion ──────────────────────────────────────────────────────
def add_kicker(slide, left_pt, top_pt, text, on_dark=False,
               filet_color=None, text_color=None):
    """Kicker uppercase + filet jaune 32pt à gauche."""
    if filet_color is None:
        filet_color = YELLOW_400
    if text_color is None:
        text_color = TEXT_SECONDARY if not on_dark else RGBColor_from_alpha(255, 255, 255, 0.7)

    # Filet
    filet = add_rect(slide, left_pt, top_pt + 5, 24, 2, filet_color)
    disable_shadow(filet)
    # Texte
    add_text(
        slide, left_pt + 30, top_pt - 2, 600, 18,
        text.upper(), font=FONT_BODY, size=SIZE_KICKER,
        color=text_color, align=PP_ALIGN.LEFT,
    )


def add_h1(slide, left_pt, top_pt, width_pt, text, on_dark=False, color=None):
    """Titre H1 grand (40pt par défaut), wraps."""
    if color is None:
        from theme import TEXT_ON_NAVY
        color = TEXT_PRIMARY if not on_dark else TEXT_ON_NAVY
    return add_text(
        slide, left_pt, top_pt, width_pt, 120, text,
        font=FONT_DISPLAY, size=SIZE_H1, bold=True,
        color=color, line_spacing=1.08,
    )


def RGBColor_from_alpha(r, g, b, a):
    """Approxime un blanc transparent avec une teinte gris-bleu sur fond navy."""
    from pptx.dml.color import RGBColor
    # Sur navy-900, blanc à 70% donne ~ #C6CBD5
    if a >= 0.95:
        return RGBColor(r, g, b)
    base = 26  # navy-900 R approx
    return RGBColor(
        int(r * a + base * (1 - a)),
        int(g * a + 35 * (1 - a)),
        int(b * a + 53 * (1 - a)),
    )
