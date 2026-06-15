import { escapeHtml, escapeHtmlLight, kicker } from './_shared.mjs';

export const css = `
.fiche {
  background: var(--surface-50);
  border: 1px solid var(--border-subtle);
  border-radius: var(--r-lg);
  padding: clamp(24px, 3vw, 36px);
  display: grid; gap: 14px;
}
.fiche-row {
  display: grid;
  grid-template-columns: 32px 1fr 180px;
  gap: 14px;
  align-items: baseline;
  padding-bottom: 12px;
  border-bottom: 1px dashed var(--border-subtle);
}
.fiche-row:last-child { border-bottom: 0; padding-bottom: 0; }
.fiche-row .n {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--yellow-600);
}
.fiche-row .label { font-size: 15px; }
.fiche-row .blank {
  border-bottom: 2px dotted var(--text-tertiary);
  min-height: 24px;
}
@media (max-width: 720px) {
  .fiche-row { grid-template-columns: 24px 1fr; }
  .fiche-row .blank { grid-column: 1 / -1; margin-top: 8px; }
}
`;

export function render(slide) {
  const items = slide.items || [];
  const rowsHtml = items.map((it, i) => `
    <div class="fiche-row">
      <span class="n">${String(i+1).padStart(2,'0')}</span>
      <span class="label">${escapeHtml(it)}</span>
      <span class="blank"></span>
    </div>`).join('');
  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
      ${slide.lead ? `<p class="lead" style="margin-top:16px; max-width:60ch;">${escapeHtmlLight(slide.lead)}</p>` : ''}
    </header>
    <div class="fiche animate-item" style="margin-top:32px;">
      ${rowsHtml}
    </div>
  </div>
</section>`;
}
