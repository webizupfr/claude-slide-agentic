"""
theme.py — constantes design Impulsion en primitives PowerPoint.

Source : lit design_system/tokens.json si dispo, sinon fallback hardcodé.
Toutes les positions sont en points (Pt). Slide 16:9 = 960 x 540 pt.
"""

import json
from pathlib import Path

from pptx.dml.color import RGBColor
from pptx.util import Pt, Emu


# ─── Loader tokens.json ──────────────────────────────────────────────────────
def _find_tokens_json():
    """Cherche design_system/tokens.json en remontant l'arborescence."""
    current = Path(__file__).resolve().parent
    for _ in range(8):  # max 8 niveaux up
        candidate = current / "design_system" / "tokens.json"
        if candidate.exists():
            return candidate
        if current.parent == current:
            break
        current = current.parent
    return None


def _hex_to_rgb(hex_str):
    """'#1A2335' → RGBColor(0x1A, 0x23, 0x35)."""
    h = hex_str.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


_tokens_path = _find_tokens_json()
if _tokens_path:
    with _tokens_path.open(encoding="utf-8") as f:
        _T = json.load(f)
    _COLORS = _T["colors"]
    _USING_TOKENS = True
else:
    _T = None
    _COLORS = None
    _USING_TOKENS = False


def _color(family, key, fallback_hex):
    """Lit hex depuis tokens.json, sinon utilise le fallback."""
    if _COLORS is None:
        return _hex_to_rgb(fallback_hex)
    return _hex_to_rgb(_COLORS[family][key]["hex"])


# ─── Dimensions slide canoniques 16:9 ────────────────────────────────────────
SLIDE_W_EMU = 12192000   # 13.333 in = 960 pt
SLIDE_H_EMU = 6858000    #  7.500 in = 540 pt
SLIDE_W_PT = 960
SLIDE_H_PT = 540

# ─── Marges ──────────────────────────────────────────────────────────────────
MARGIN_X = 60          # marge horizontale standard
MARGIN_Y = 50          # marge verticale standard
CONTENT_W = SLIDE_W_PT - 2 * MARGIN_X    # 840 pt
CONTENT_H = SLIDE_H_PT - 2 * MARGIN_Y    # 440 pt


# ─── Couleurs Impulsion — lues depuis tokens.json ────────────────────────────
NAVY_950  = _color("navy", "950", "#0F1420")
NAVY_900  = _color("navy", "900", "#1A2335")
NAVY_700  = _color("navy", "700", "#2C3652")
NAVY_500  = _color("navy", "500", "#525E7D")
NAVY_200  = _color("navy", "200", "#C6CBD5")
NAVY_100  = _color("navy", "100", "#E2E4EA")
NAVY_50   = _color("navy", "50",  "#F2F3F5")

YELLOW_400 = _color("yellow", "400", "#FCD62C")
YELLOW_500 = _color("yellow", "500", "#F5C72B")
YELLOW_600 = _color("yellow", "600", "#D9A61A")

SURFACE_50  = _color("surface", "50",  "#FEFEFE")
SURFACE_100 = _color("surface", "100", "#F6F6F7")
SURFACE_200 = _color("surface", "200", "#E9EAEC")

TEXT_PRIMARY    = _color("text", "primary",   "#1C222D")
TEXT_SECONDARY  = _color("text", "secondary", "#595F73")
TEXT_TERTIARY   = _color("text", "tertiary",  "#8B91A1")
TEXT_ON_NAVY    = _color("text", "onNavy",    "#FFFFFF")
TEXT_MUTED_NAVY = NAVY_200  # navy-200 lisible sur fond navy


# ─── Polices ─────────────────────────────────────────────────────────────────
# Inter est un Google Font, dispo nativement dans Google Slides depuis 2023.
# Sur Office, fallback automatique vers Aptos / Calibri / Arial.
FONT_DISPLAY = "Inter"
FONT_BODY    = "Inter"
FONT_MONO    = "Cascadia Mono"  # dispo Office natif. Fallback : Consolas / Menlo


# ─── Tailles de typographie (en points) ──────────────────────────────────────
SIZE_DISPLAY = 64    # cover hero, divider
SIZE_H1      = 40    # titre de slide
SIZE_H2      = 32    # sous-titre
SIZE_H3      = 20    # titre de carte
SIZE_LEAD    = 18    # paragraphe d'intro
SIZE_BODY    = 14    # corps texte
SIZE_SMALL   = 12    # captions, meta
SIZE_KICKER  = 11    # kicker uppercase
SIZE_MONO    = 11    # code / prompts
SIZE_HUGE    = 200   # divider number


# ─── Helpers de positionnement (points → EMU) ────────────────────────────────
def pt_to_emu(value):
    """Convertit des points en EMU (English Metric Units)."""
    return int(value * 12700)


def box(left, top, width, height):
    """Retourne un tuple (left, top, width, height) en EMU."""
    return (pt_to_emu(left), pt_to_emu(top), pt_to_emu(width), pt_to_emu(height))
