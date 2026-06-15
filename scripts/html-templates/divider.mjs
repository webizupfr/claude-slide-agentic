import { escapeHtml, escapeHtmlLight, kicker } from './_shared.mjs';

export const css = `
.divider-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(120px, 18vw, 240px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--yellow-400);
}
.divider-meta {
  display: inline-flex; align-items: center; gap: 16px;
  margin-top: 24px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted-on-navy);
}
.divider-meta span {
  padding: 6px 12px;
  border: 1px solid var(--border-on-navy);
  border-radius: 999px;
}
`;

export function render(slide) {
  const tagsHtml = (slide.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join('');
  return `
<section class="slide dark hero-bg center" id="s${slide.n}">
  <div class="slide-inner">
    ${kicker(slide.kicker, true)}
    <div class="divider-num animate-item" style="margin-top:24px;">${escapeHtml(slide.num)}</div>
    <h2 class="display animate-item" style="margin-top:8px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    ${slide.lead ? `<p class="lead animate-item" style="margin-top:20px; max-width:54ch; color:var(--text-muted-on-navy);">${escapeHtmlLight(slide.lead)}</p>` : ''}
    ${tagsHtml ? `<div class="divider-meta animate-item">${tagsHtml}</div>` : ''}
  </div>
</section>`;
}
