import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.loop-wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 4vw, 64px);
  align-items: center;
}
.loop-svg {
  width: 100%;
  max-width: 460px;
  aspect-ratio: 1;
  margin: 0 auto;
}
.loop-svg .ring {
  fill: none;
  stroke: var(--navy-200);
  stroke-width: 1.5;
  stroke-dasharray: 6 6;
}
.loop-svg .arrow {
  fill: var(--yellow-400);
}
.loop-svg .node {
  fill: var(--surface-50);
  stroke: var(--navy-900);
  stroke-width: 2;
}
.loop-svg .node.featured { fill: var(--yellow-400); }
.loop-svg .node-label {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  fill: var(--navy-900);
  text-anchor: middle;
}
.loop-svg .node-num {
  font-family: var(--font-mono);
  font-size: 10px;
  fill: var(--text-tertiary);
  text-anchor: middle;
}
.loop-center {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 600;
  fill: var(--text-secondary);
  text-anchor: middle;
}
.loop-list {
  display: grid;
  gap: 14px;
}
.loop-step {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}
.loop-step:last-child { border-bottom: 0; padding-bottom: 0; }
.loop-step-n {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--yellow-600);
  padding-top: 2px;
}
.loop-step h4 {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}
.loop-step p {
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-secondary);
  margin-top: 4px;
}
@media (max-width: 900px) { .loop-wrap { grid-template-columns: 1fr; } }
`;

// 4 nodes positionnés en haut / droite / bas / gauche
const NODE_POSITIONS = [
  { x: 200, y: 50,  angle: 0,   label: 'top' },
  { x: 350, y: 200, angle: 90,  label: 'right' },
  { x: 200, y: 350, angle: 180, label: 'bottom' },
  { x: 50,  y: 200, angle: 270, label: 'left' },
];

export function render(slide) {
  const nodes = (slide.nodes || []).slice(0, 4);
  const center = slide.center_label || '';

  const nodesSvg = nodes.map((n, i) => {
    const pos = NODE_POSITIONS[i];
    const isFeatured = n.featured;
    return `
    <g>
      <circle class="node${isFeatured ? ' featured' : ''}" cx="${pos.x}" cy="${pos.y}" r="44"/>
      <text class="node-num" x="${pos.x}" y="${pos.y - 6}">${String(i+1).padStart(2,'0')}</text>
      <text class="node-label" x="${pos.x}" y="${pos.y + 12}">${escapeHtml(n.title || '')}</text>
    </g>`;
  }).join('');

  const listHtml = nodes.map((n, i) => `
    <div class="loop-step animate-item">
      <span class="loop-step-n">${String(i+1).padStart(2,'0')}</span>
      <div>
        <h4>${escapeHtml(n.title || '')}</h4>
        ${n.body ? `<p>${escapeHtmlLight(n.body)}</p>` : ''}
      </div>
    </div>`).join('');

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="loop-wrap" style="margin-top:40px;">
      <svg class="loop-svg animate-item" viewBox="0 0 400 400">
        <circle class="ring" cx="200" cy="200" r="150"/>
        <!-- arrows entre nodes -->
        <polygon class="arrow" points="280,90 295,98 280,106"/>
        <polygon class="arrow" points="310,280 302,295 294,280"/>
        <polygon class="arrow" points="120,310 105,302 120,294"/>
        <polygon class="arrow" points="90,120 98,105 106,120"/>
        ${nodesSvg}
        ${center ? `<text class="loop-center" x="200" y="205">${escapeHtml(center)}</text>` : ''}
      </svg>
      <div class="loop-list">
        ${listHtml}
      </div>
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
