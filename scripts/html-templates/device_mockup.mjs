import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.mockup-wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 4vw, 64px);
  align-items: center;
}
.mockup-frame {
  background: var(--navy-900);
  border-radius: 18px;
  padding: 12px;
  box-shadow: 0 30px 60px -20px rgba(0,0,0,0.35);
  position: relative;
}
.mockup-frame.macbook {
  border-radius: 12px 12px 4px 4px;
  padding: 16px 16px 36px;
}
.mockup-frame.macbook::after {
  content: "";
  position: absolute;
  left: 50%; bottom: 10px;
  transform: translateX(-50%);
  width: 60px; height: 4px;
  background: var(--navy-700);
  border-radius: 2px;
}
.mockup-frame.iphone {
  max-width: 280px;
  margin: 0 auto;
  border-radius: 36px;
  padding: 14px;
}
.mockup-frame.iphone::before {
  content: "";
  position: absolute;
  top: 22px; left: 50%;
  transform: translateX(-50%);
  width: 90px; height: 22px;
  background: var(--navy-900);
  border-radius: 0 0 12px 12px;
  z-index: 2;
}
.mockup-screen {
  background: var(--surface-50);
  border-radius: 6px;
  aspect-ratio: 16 / 10;
  display: grid;
  place-items: center;
  overflow: hidden;
  position: relative;
}
.mockup-frame.iphone .mockup-screen { aspect-ratio: 9 / 19.5; border-radius: 24px; }
.mockup-screen img { width: 100%; height: 100%; object-fit: cover; }
.mockup-screen .placeholder {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-tertiary);
  text-align: center;
  padding: 20px;
}
.mockup-screen .placeholder strong { color: var(--text-secondary); display: block; font-size: 14px; margin-bottom: 6px; }
.mockup-features {
  display: grid;
  gap: 14px;
}
.mockup-feature {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 12px;
}
.mockup-feature-bullet {
  width: 8px; height: 8px;
  background: var(--yellow-400);
  border-radius: 50%;
  margin-top: 8px;
}
.mockup-feature h4 {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}
.mockup-feature p {
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-secondary);
  margin-top: 4px;
}
@media (max-width: 900px) { .mockup-wrap { grid-template-columns: 1fr; } }
`;

export function render(slide) {
  const device = slide.device || 'macbook';
  const features = slide.features || [];

  const screenContent = slide.screenshot
    ? `<img src="${escapeHtml(slide.screenshot)}" alt="${escapeHtml(slide.alt || '')}"/>`
    : `<div class="placeholder"><strong>${escapeHtml(slide.screen_title || 'Aperçu produit')}</strong>${escapeHtml(slide.screen_body || 'Screenshot à venir')}</div>`;

  const featuresHtml = features.map(f => `
    <div class="mockup-feature animate-item">
      <span class="mockup-feature-bullet"></span>
      <div>
        <h4>${escapeHtml(f.title)}</h4>
        ${f.body ? `<p>${escapeHtmlLight(f.body)}</p>` : ''}
      </div>
    </div>`).join('');

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:24ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="mockup-wrap" style="margin-top:48px;">
      <div class="mockup-frame ${escapeHtml(device)} animate-item">
        <div class="mockup-screen">${screenContent}</div>
      </div>
      <div class="mockup-features">${featuresHtml}</div>
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
