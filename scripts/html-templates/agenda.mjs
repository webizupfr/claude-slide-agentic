import { escapeHtml, kicker } from './_shared.mjs';

export const css = `
.agenda-list { display: grid; gap: 0; }
.agenda-row {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: baseline; gap: 28px;
  padding: 22px 0 22px 12px;
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
  transition: padding-left var(--dur-base) var(--ease-out);
}
.agenda-row::before {
  content: ""; position: absolute; left: 0; top: 50%;
  width: 3px; height: 0;
  background: var(--yellow-400);
  transform: translateY(-50%);
  transition: height var(--dur-base) var(--ease-out);
}
.agenda-row.on::before { height: 60%; }
.agenda-row.on { padding-left: 22px; }
.agenda-num {
  font-family: var(--font-mono);
  font-size: 13px; color: var(--text-tertiary);
}
.agenda-row.on .agenda-num { color: var(--navy-900); }
.agenda-title {
  font-family: var(--font-display);
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 600; letter-spacing: -0.01em;
}
.agenda-meta {
  font-family: var(--font-body);
  font-size: 13px; color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 720px) {
  .agenda-row { grid-template-columns: 40px 1fr; }
  .agenda-meta { display: none; }
}
`;

export function render(slide) {
  const itemsHtml = (slide.items || []).map((it, i) => `
    <li class="agenda-row${it.active ? ' on' : ''} animate-item">
      <span class="agenda-num">${escapeHtml(it.num || String(i+1).padStart(2,'0'))}</span>
      <span class="agenda-title">${escapeHtml(it.title)}</span>
      ${it.meta ? `<span class="agenda-meta">${escapeHtml(it.meta)}</span>` : ''}
    </li>`).join('');
  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker || 'Sommaire')}
      <h2 class="h1" style="margin-top:20px; max-width:20ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <ol class="agenda-list" style="margin-top:48px;">
      ${itemsHtml}
    </ol>
  </div>
</section>`;
}
