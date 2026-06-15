import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.bento {
  display: grid;
  grid-template-columns: repeat(var(--cols, 3), 1fr);
  gap: 14px;
}
.bento-card {
  background: var(--surface-50);
  border: 1px solid var(--border-subtle);
  border-radius: var(--r-lg);
  padding: 20px 22px;
  display: flex; flex-direction: column; gap: 8px;
}
.bento-card.featured {
  background: var(--navy-900);
  color: var(--text-on-navy);
  border-color: var(--navy-900);
}
.bento-num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--yellow-600);
  letter-spacing: 0.04em;
}
.bento-card.featured .bento-num { color: var(--yellow-400); }
.bento-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 17px;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
.bento-body {
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--text-secondary);
}
.bento-card.featured .bento-body { color: var(--text-muted-on-navy); }
@media (max-width: 900px) {
  .bento { grid-template-columns: 1fr; }
}
`;

export function render(slide) {
  const cards = slide.cards || [];
  const cols = slide.cols || (cards.length <= 3 ? cards.length : (cards.length === 4 ? 4 : 3));
  const cardsHtml = cards.map(c => `
    <div class="bento-card${c.featured ? ' featured' : ''}">
      ${c.num ? `<div class="bento-num">${escapeHtml(c.num)}</div>` : ''}
      ${c.title ? `<div class="bento-title">${escapeHtml(c.title)}</div>` : ''}
      ${c.body ? `<p class="bento-body">${escapeHtmlLight(c.body)}</p>` : ''}
    </div>`).join('');

  const altClass = slide.alt ? ' alt' : '';
  return `
<section class="slide${altClass}" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:26ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="bento animate-item" style="--cols:${cols}; margin-top:40px;">
      ${cardsHtml}
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
