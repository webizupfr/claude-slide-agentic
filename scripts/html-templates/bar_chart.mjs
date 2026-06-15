import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.bar-chart {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  align-items: end;
}
.bar-row {
  display: grid;
  grid-template-columns: 200px 1fr 100px;
  gap: 16px;
  align-items: center;
}
.bar-label {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  text-align: right;
  line-height: 1.3;
}
.bar-track {
  height: 32px;
  background: var(--surface-100);
  border-radius: var(--r-md);
  position: relative;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: var(--navy-900);
  border-radius: var(--r-md);
  width: 0%;
  transition: width 800ms var(--ease-out);
}
.bar-fill.featured { background: var(--yellow-400); }
.slide.active .bar-fill { width: var(--w, 0%); }
.bar-value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 18px;
  color: var(--navy-900);
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.bar-axis {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-tertiary);
  letter-spacing: 0.04em;
}
@media (max-width: 900px) {
  .bar-row { grid-template-columns: 100px 1fr 70px; gap: 10px; }
  .bar-label { font-size: 13px; }
}
`;

export function render(slide) {
  const data = slide.data || [];
  const unit = slide.unit || '';
  const max = Math.max(...data.map(d => Number(d.value) || 0), 1);

  const bars = data.map(d => {
    const pct = (Number(d.value) / max) * 100;
    const featured = d.featured ? ' featured' : '';
    return `
    <div class="bar-row animate-item">
      <span class="bar-label">${escapeHtml(d.label)}</span>
      <div class="bar-track"><div class="bar-fill${featured}" style="--w:${pct.toFixed(1)}%"></div></div>
      <span class="bar-value">${escapeHtml(String(d.value))}${unit ? ' ' + escapeHtml(unit) : ''}</span>
    </div>`;
  }).join('');

  const axisHtml = slide.axis_min != null || slide.axis_max != null ? `
    <div class="bar-axis">
      <span>${escapeHtml(String(slide.axis_min || 0))}${unit ? ' ' + escapeHtml(unit) : ''}</span>
      <span>${escapeHtml(String(slide.axis_max || max))}${unit ? ' ' + escapeHtml(unit) : ''}</span>
    </div>` : '';

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:26ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="bar-chart" style="margin-top:48px; max-width:900px;">
      ${bars}
      ${axisHtml}
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
