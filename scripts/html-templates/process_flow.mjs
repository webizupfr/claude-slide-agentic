import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.pf-steps {
  display: grid;
  gap: 0;
  grid-template-columns: repeat(var(--steps, 4), 1fr);
  position: relative;
}
.pf-step {
  padding: 0 clamp(12px, 2vw, 24px);
  position: relative;
}
.pf-step:not(:last-child)::after {
  content: "→";
  position: absolute;
  top: clamp(16px, 2vw, 24px);
  right: -10px;
  color: var(--yellow-400);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 22px;
  z-index: 2;
}
.pf-num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(36px, 4.4vw, 56px);
  color: var(--yellow-400);
  letter-spacing: -0.025em;
  line-height: 1;
  display: block;
}
.pf-title {
  font-family: var(--font-display);
  font-size: clamp(17px, 1.8vw, 22px);
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-top: 20px;
}
.pf-body {
  font-size: 14px; line-height: 1.5;
  color: var(--text-secondary);
  margin-top: 10px;
  max-width: 28ch;
}
.pf-meta {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid var(--border-subtle);
}
@media (max-width: 900px) {
  .pf-steps { grid-template-columns: 1fr; gap: 24px; }
  .pf-step { padding-left: 20px; border-left: 2px solid var(--navy-100); }
  .pf-step:not(:last-child)::after { display: none; }
  .pf-body { max-width: none; }
}
`;

export function render(slide) {
  const steps = slide.steps || [];
  const n = steps.length;
  const stepsHtml = steps.map(step => `
    <div class="pf-step">
      <span class="pf-num">${escapeHtml(step.num)}</span>
      <div class="pf-title">${escapeHtml(step.title)}</div>
      ${step.body ? `<p class="pf-body">${escapeHtmlLight(step.body)}</p>` : ''}
      ${step.meta ? `<div class="pf-meta">${escapeHtml(step.meta)}</div>` : ''}
    </div>`).join('');

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="pf-steps animate-item" style="--steps:${n}; margin-top:48px;">
      ${stepsHtml}
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
