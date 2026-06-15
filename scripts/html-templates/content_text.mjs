import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = ``;  // utilise uniquement le CSS du shell

function renderSection(sec) {
  if (typeof sec === 'string') {
    return `<p class="body animate-item">${escapeHtmlLight(sec)}</p>`;
  }
  const parts = [];
  if (sec.h3) parts.push(`<h3 class="h3 animate-item">${escapeHtml(sec.h3)}</h3>`);
  if (sec.body) parts.push(`<p class="body animate-item" style="margin-top:8px;">${escapeHtmlLight(sec.body)}</p>`);
  if (sec.bullets) {
    const bullets = sec.bullets.map(b => `<li style="padding-left:20px; position:relative; line-height:1.55;"><span style="position:absolute; left:0; color:var(--yellow-600); font-weight:600;">→</span>${escapeHtmlLight(b)}</li>`).join('');
    parts.push(`<ul class="stack stack-2 animate-item" style="margin-top:10px;">${bullets}</ul>`);
  }
  return `<div class="stack stack-2" style="margin-top:24px;">${parts.join('')}</div>`;
}

export function render(slide) {
  const altClass = slide.alt ? ' alt' : '';
  const sectionsHtml = (slide.sections || []).map(renderSection).join('');
  return `
<section class="slide${altClass}" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    ${slide.lead ? `<p class="lead animate-item" style="margin-top:24px; max-width:60ch;">${escapeHtmlLight(slide.lead)}</p>` : ''}
    ${sectionsHtml ? `<div style="margin-top:24px;">${sectionsHtml}</div>` : ''}
    ${callout(slide.callout)}
  </div>
</section>`;
}
