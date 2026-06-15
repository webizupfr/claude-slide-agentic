import { escapeHtml, escapeHtmlLight, kicker } from './_shared.mjs';

export const css = `
.big-quote {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(36px, 5.6vw, 72px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  max-width: 20ch;
}
`;

export function render(slide) {
  const bg = slide.bg === 'navy' ? 'dark' : 'yellow';
  const onDark = bg === 'dark';
  const leadColor = bg === 'yellow' ? 'var(--navy-700)' : 'var(--text-muted-on-navy)';
  return `
<section class="slide ${bg} center" id="s${slide.n}">
  <div class="slide-inner">
    ${kicker(slide.kicker, onDark)}
    <p class="big-quote animate-item" style="margin-top:24px;">${escapeHtml(slide.quote)}</p>
    ${slide.lead ? `<p class="lead animate-item" style="margin-top:32px; max-width:54ch; color:${leadColor};">${escapeHtmlLight(slide.lead)}</p>` : ''}
  </div>
</section>`;
}
