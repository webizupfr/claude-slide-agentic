import { escapeHtml, escapeHtmlLight, kicker, splitAccent } from './_shared.mjs';

export const css = `
.hero-bg { position: relative; overflow: hidden; }
.hero-bg::before {
  content: "";
  position: absolute; inset: 0;
  background-image:
    linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse 80% 80% at 30% 30%, black 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 30% 30%, black 35%, transparent 100%);
  pointer-events: none;
}
.hero-bg > * { position: relative; }
.hero-stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: clamp(20px, 3vw, 48px);
  margin-top: clamp(48px, 6vw, 80px);
  padding-top: 32px;
  border-top: 1px solid var(--border-on-navy);
}
.hero-stat .num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(36px, 4.4vw, 56px);
  line-height: 1;
  color: var(--yellow-400);
  letter-spacing: -0.025em;
}
.hero-stat .label {
  margin-top: 8px;
  font-size: 14px;
  color: var(--text-muted-on-navy);
}
@media (max-width: 720px) {
  .hero-stats { grid-template-columns: 1fr; gap: 20px; }
}
`;

export function render(slide) {
  const titleParts = splitAccent(slide.title, slide.title_accent);
  const titleHtml = titleParts.accent
    ? `${escapeHtml(titleParts.before).trim()}<br><span class="accent-y">${escapeHtml(titleParts.accent)}</span>${escapeHtml(titleParts.after || '')}`
    : escapeHtml(titleParts.full);

  const statsHtml = (slide.stats || []).slice(0, 3).map(s => `
    <div class="hero-stat">
      <div class="num">${escapeHtml(s.num)}</div>
      <div class="label">${escapeHtml(s.label)}</div>
    </div>`).join('');

  return `
<section class="slide dark hero-bg" id="s${slide.n}">
  <div class="slide-inner">
    ${kicker(slide.kicker || '', true)}
    <h1 class="display animate-item" style="margin-top:24px; max-width:18ch;">
      ${titleHtml}
    </h1>
    ${slide.lead ? `<p class="lead animate-item" style="margin-top:24px; max-width:54ch;">${escapeHtmlLight(slide.lead)}</p>` : ''}
    ${statsHtml ? `<div class="hero-stats animate-item">${statsHtml}</div>` : ''}
  </div>
</section>`;
}
