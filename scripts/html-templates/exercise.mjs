import { escapeHtml, escapeHtmlLight, kicker } from './_shared.mjs';

export const css = `
.exercise {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(28px, 3.5vw, 56px);
  align-items: start;
}
.exercise-steps {
  counter-reset: step;
  display: grid; gap: 14px;
}
.exercise-steps li {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 14px;
  align-items: baseline;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
  counter-increment: step;
}
.exercise-steps li:last-child { border-bottom: 0; padding-bottom: 0; }
.exercise-steps li::before {
  content: counter(step, decimal-leading-zero);
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--yellow-600);
  padding-top: 2px;
}
.exercise-timer {
  background: var(--navy-900);
  color: var(--text-on-navy);
  border-radius: var(--r-lg);
  padding: clamp(24px, 3vw, 36px);
  text-align: center;
  align-self: start;
}
.exercise-timer .clock {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(48px, 6.4vw, 88px);
  line-height: 1;
  color: var(--yellow-400);
  letter-spacing: -0.04em;
}
.exercise-timer .label-top {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted-on-navy);
  margin-bottom: 12px;
}
.exercise-timer .label-bottom {
  margin-top: 12px;
  font-size: 13px;
  color: var(--text-muted-on-navy);
}
@media (max-width: 900px) {
  .exercise { grid-template-columns: 1fr; }
}
`;

export function render(slide) {
  const steps = (slide.steps || []).map(s => `<li><span class="body">${escapeHtmlLight(s)}</span></li>`).join('');
  return `
<section class="slide alt" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="exercise animate-item" style="margin-top:40px;">
      <ol class="exercise-steps">${steps}</ol>
      <div class="exercise-timer">
        <div class="label-top">Timer</div>
        <div class="clock">${escapeHtml(slide.timer || '15:00')}</div>
        <div class="label-bottom">${escapeHtml(slide.timer_label || '')}</div>
      </div>
    </div>
  </div>
</section>`;
}
