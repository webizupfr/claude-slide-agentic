import { escapeHtml, escapeHtmlLight, kicker } from './_shared.mjs';

export const css = `
.cta-wrap { text-align: center; }
.cta-h2 {
  font-family: var(--font-display);
  font-size: clamp(40px, 6.2vw, 84px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--navy-900);
  margin: 24px auto 24px;
  max-width: 22ch;
}
.cta-h2.on-dark { color: var(--text-on-navy); }
.cta-lead {
  font-family: var(--font-body);
  font-size: clamp(17px, 1.6vw, 21px);
  color: var(--navy-700);
  max-width: 56ch;
  margin: 0 auto 36px;
  line-height: 1.5;
}
.cta-lead.on-dark { color: var(--text-muted-on-navy); }
.cta-list {
  display: inline-flex; flex-direction: column;
  gap: 6px;
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--navy-700);
  margin-top: 8px;
}
.cta-list.on-dark { color: var(--text-muted-on-navy); }
.cta-list li::before { content: "→ "; color: var(--navy-900); font-weight: 600; }
.cta-list.on-dark li::before { color: var(--yellow-400); }
`;

export function render(slide) {
  const bg = slide.bg === 'navy' ? 'dark' : 'yellow';
  const onDarkCls = bg === 'dark' ? ' on-dark' : '';
  const bullets = (slide.bullets || []).map(b => `<li>${escapeHtmlLight(b)}</li>`).join('');
  return `
<section class="slide ${bg} center" id="s${slide.n}">
  <div class="slide-inner cta-wrap">
    ${kicker(slide.kicker || 'Mot de la fin', bg === 'dark')}
    <h2 class="cta-h2${onDarkCls} animate-item">${escapeHtmlLight(slide.title)}</h2>
    ${slide.lead ? `<p class="cta-lead${onDarkCls} animate-item">${escapeHtmlLight(slide.lead)}</p>` : ''}
    ${bullets ? `<ul class="cta-list${onDarkCls} animate-item" style="text-align:left;">${bullets}</ul>` : ''}
    ${slide.sign ? `<p class="small animate-item" style="margin-top:48px; color:${bg === 'dark' ? 'var(--text-muted-on-navy)' : 'var(--navy-700)'};">${escapeHtml(slide.sign)}</p>` : ''}
  </div>
</section>`;
}
