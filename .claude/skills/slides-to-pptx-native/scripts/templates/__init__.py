"""Registre des templates PPTX-natifs."""

from . import (
    cover_hero, divider, agenda, quote_big, content_text,
    comparison_table, process_flow, cards_grid, code_block,
    exercise, fiche_form, cta_closing,
    # v2.1 — chantier 5
    bar_chart, timeline, agent_loop, device_mockup,
)


REGISTRY = {
    "cover_hero":       cover_hero.render,
    "divider":          divider.render,
    "agenda":           agenda.render,
    "quote_big":        quote_big.render,
    "content_text":     content_text.render,
    "comparison_table": comparison_table.render,
    "process_flow":     process_flow.render,
    "cards_grid":       cards_grid.render,
    "code_block":       code_block.render,
    "exercise":         exercise.render,
    "fiche_form":       fiche_form.render,
    "cta_closing":      cta_closing.render,
    # v2.1
    "bar_chart":        bar_chart.render,
    "timeline":         timeline.render,
    "agent_loop":       agent_loop.render,
    "device_mockup":    device_mockup.render,
}


def render(template_name, slide, data):
    """Rend une slide selon son template. Lève KeyError si template inconnu."""
    if template_name not in REGISTRY:
        raise KeyError(
            f"Template inconnu : '{template_name}'. "
            f"Disponibles : {sorted(REGISTRY)}"
        )
    return REGISTRY[template_name](slide, data)
