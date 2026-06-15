import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.prompt-block {
  background: var(--navy-950);
  color: var(--text-on-navy);
  border-radius: var(--r-lg);
  padding: clamp(20px, 2.4vw, 28px) clamp(22px, 2.6vw, 32px);
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.65;
  white-space: pre-wrap;
  border-left: 3px solid var(--yellow-400);
  max-height: 60vh;
  overflow-y: auto;
}
.prompt-block .tag { color: var(--yellow-400); font-weight: 500; }
.prompt-block .muted { color: rgba(255,255,255,0.55); font-style: italic; }
`;

function renderPrompt(prompt) {
  if (typeof prompt === 'string') {
    return escapeHtml(prompt);
  }
  if (Array.isArray(prompt)) {
    return prompt.map(run => {
      const text = escapeHtml(run.text || '');
      if (run.role === 'tag') return `<span class="tag">${text}</span>`;
      if (run.role === 'muted') return `<span class="muted">${text}</span>`;
      return text;
    }).join('');
  }
  return '';
}

export function render(slide) {
  const bg = slide.bg || 'dark';
  const slideClass = bg === 'dark' ? 'slide darker' : 'slide';
  const onDark = bg === 'dark';

  return `
<section class="${slideClass}" id="s${slide.n}">
  <div class="slide-inner">
    ${slide.kicker ? `<div class="module-tag animate-item">${escapeHtml(slide.kicker)}</div>` : ''}
    <h2 class="h1 animate-item" style="max-width:26ch;">${escapeHtml(slide.title)}</h2>
    <div class="prompt-block animate-item" style="margin-top:32px;">${renderPrompt(slide.prompt)}</div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
