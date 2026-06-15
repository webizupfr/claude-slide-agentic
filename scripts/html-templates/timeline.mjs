import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.timeline {
  position: relative;
  padding-left: 40px;
}
.timeline::before {
  content: "";
  position: absolute;
  left: 12px; top: 8px; bottom: 8px;
  width: 2px;
  background: var(--navy-100);
}
.timeline-item {
  position: relative;
  padding-bottom: 28px;
}
.timeline-item:last-child { padding-bottom: 0; }
.timeline-item::before {
  content: "";
  position: absolute;
  left: -34px; top: 8px;
  width: 14px; height: 14px;
  background: var(--surface-50);
  border: 3px solid var(--yellow-400);
  border-radius: 50%;
  box-sizing: border-box;
}
.timeline-item.done::before { background: var(--yellow-400); }
.timeline-date {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--yellow-600);
}
.timeline-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  margin-top: 4px;
}
.timeline-body {
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-top: 6px;
  max-width: 60ch;
}
`;

export function render(slide) {
  const milestones = slide.milestones || [];
  const items = milestones.map(m => `
    <div class="timeline-item${m.done ? ' done' : ''} animate-item">
      <div class="timeline-date">${escapeHtml(m.date || '')}</div>
      <div class="timeline-title">${escapeHtml(m.title)}</div>
      ${m.body ? `<p class="timeline-body">${escapeHtmlLight(m.body)}</p>` : ''}
    </div>`).join('');

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="timeline" style="margin-top:40px;">
      ${items}
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
