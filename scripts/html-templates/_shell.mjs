/**
 * _shell.mjs — produit le wrapper HTML d'un deck (head + nav + script).
 * Les 12 templates produisent uniquement le contenu de leurs <section.slide>.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..', '..');
const TOKENS = JSON.parse(readFileSync(resolve(ROOT, 'design_system/tokens.json'), 'utf-8'));

// CSS de base partagé par toutes les slides — variables Impulsion + système de deck
function baseCss() {
  const c = TOKENS.colors;
  const fonts = TOKENS.typography.fontFamilies;
  return `
    /* ═══════════════════════════════════════════════════════════
       IMPULSION VARIABLES — généré depuis tokens.json
       ═══════════════════════════════════════════════════════════ */
    :root {
      --navy-950: ${c.navy['950'].hex};
      --navy-900: ${c.navy['900'].hex};
      --navy-700: ${c.navy['700'].hex};
      --navy-500: ${c.navy['500'].hex};
      --navy-200: ${c.navy['200'].hex};
      --navy-100: ${c.navy['100'].hex};
      --navy-50:  ${c.navy['50'].hex};

      --yellow-400: ${c.yellow['400'].hex};
      --yellow-500: ${c.yellow['500'].hex};
      --yellow-600: ${c.yellow['600'].hex};

      --surface-50:  ${c.surface['50'].hex};
      --surface-100: ${c.surface['100'].hex};
      --surface-200: ${c.surface['200'].hex};

      --text-primary:   ${c.text.primary.hex};
      --text-secondary: ${c.text.secondary.hex};
      --text-tertiary:  ${c.text.tertiary.hex};
      --text-on-navy:        ${c.text.onNavy.hex};
      --text-muted-on-navy:  ${c.text.mutedOnNavy.raw};

      --border-subtle: ${c.border.subtle.raw};
      --border-strong: ${c.border.strong.raw};
      --border-on-navy: ${c.border.onNavy.raw};

      --font-display: ${fonts.display.stack};
      --font-body:    ${fonts.body.stack};
      --font-mono:    ${fonts.mono.stack};

      --r-sm: 6px; --r-md: 10px; --r-lg: 16px; --r-xl: 20px; --r-2xl: 28px;

      --ease-out: cubic-bezier(0.2, 0, 0, 1);
      --dur-fast: 150ms; --dur-base: 300ms; --dur-slow: 500ms;
    }

    /* ═══════════════════════════════════════════════════════════
       RESET + BODY
       ═══════════════════════════════════════════════════════════ */
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; height: 100%; overflow: hidden; }
    body {
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.55;
      color: var(--text-primary);
      background: var(--navy-950);
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    h1, h2, h3, h4, p, ul, ol { margin: 0; padding: 0; }
    ul, ol { list-style: none; }
    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; font: inherit; border: none; background: none; color: inherit; padding: 0; }

    /* ═══════════════════════════════════════════════════════════
       DECK STAGE — slide stacking
       ═══════════════════════════════════════════════════════════ */
    #deck {
      position: fixed; inset: 0;
      width: 100vw; height: 100vh;
      background: var(--surface-50);
    }
    .slide {
      position: absolute; inset: 0;
      width: 100%; height: 100%;
      padding: clamp(48px, 6vw, 96px) clamp(32px, 5vw, 80px) clamp(72px, 7vw, 112px);
      background: var(--surface-50); color: var(--text-primary);
      opacity: 0; visibility: hidden; transform: translateY(12px);
      transition:
        opacity 400ms var(--ease-out),
        transform 400ms var(--ease-out),
        visibility 0s linear 400ms;
      overflow-y: auto; overflow-x: hidden;
    }
    .slide.active {
      opacity: 1; visibility: visible; transform: translateY(0);
      transition:
        opacity 400ms var(--ease-out) 60ms,
        transform 400ms var(--ease-out) 60ms,
        visibility 0s linear 0s;
    }
    .slide.dark { background: var(--navy-900); color: var(--text-on-navy); }
    .slide.darker { background: var(--navy-950); color: var(--text-on-navy); }
    .slide.yellow { background: var(--yellow-400); color: var(--navy-900); }
    .slide.alt { background: var(--surface-100); }

    .slide-inner {
      max-width: 1240px; width: 100%; margin: 0 auto;
      display: flex; flex-direction: column; justify-content: center;
      min-height: 100%;
    }
    .slide.center .slide-inner { text-align: center; align-items: center; }

    /* ═══════════════════════════════════════════════════════════
       NAV BAR
       ═══════════════════════════════════════════════════════════ */
    .deck-nav {
      position: fixed; bottom: 18px; left: 50%;
      transform: translateX(-50%);
      display: inline-flex; align-items: center; gap: 14px;
      padding: 8px 14px;
      background: rgba(26, 35, 53, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border-radius: 999px;
      color: var(--text-on-navy);
      z-index: 50;
      font-family: var(--font-mono);
      font-size: 12px; letter-spacing: 0.04em;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.18);
    }
    .deck-nav button {
      width: 28px; height: 28px;
      border-radius: 50%;
      display: grid; place-items: center;
      color: var(--text-on-navy);
      transition: background var(--dur-fast) var(--ease-out);
    }
    .deck-nav button:hover { background: rgba(255, 255, 255, 0.12); }
    .deck-nav button:disabled { opacity: 0.35; cursor: default; }
    .deck-nav svg { width: 14px; height: 14px; }
    .deck-counter { min-width: 56px; text-align: center; }
    .deck-counter strong { color: var(--yellow-400); font-weight: 500; }

    .deck-progress {
      position: fixed; top: 0; left: 0; right: 0; height: 3px;
      background: transparent; z-index: 50;
    }
    .deck-progress-bar {
      height: 100%; width: 0%;
      background: var(--yellow-400);
      transition: width 400ms var(--ease-out);
    }

    .deck-corner {
      position: fixed; top: 18px; right: 22px; z-index: 50;
      display: inline-flex; align-items: center; gap: 8px;
      font-family: var(--font-display);
      font-weight: 600; font-size: 14px;
      color: var(--text-secondary);
      letter-spacing: -0.01em;
    }
    .deck-corner .mark {
      width: 18px; height: 18px;
      background: var(--yellow-400);
      border-radius: 4px;
      display: grid; place-items: center;
      color: var(--navy-900);
      font-weight: 700; font-size: 11px;
    }

    /* ═══════════════════════════════════════════════════════════
       TYPOGRAPHY
       ═══════════════════════════════════════════════════════════ */
    .display {
      font-family: var(--font-display);
      font-size: clamp(40px, 6vw, 84px);
      font-weight: 600; line-height: 1.02; letter-spacing: -0.025em;
    }
    .h1 {
      font-family: var(--font-display);
      font-size: clamp(32px, 4.4vw, 56px);
      font-weight: 600; line-height: 1.08; letter-spacing: -0.02em;
    }
    .h2 {
      font-family: var(--font-display);
      font-size: clamp(26px, 3.2vw, 42px);
      font-weight: 600; line-height: 1.1; letter-spacing: -0.015em;
    }
    .h3 {
      font-family: var(--font-display);
      font-size: clamp(19px, 1.9vw, 24px);
      font-weight: 600; line-height: 1.2; letter-spacing: -0.01em;
    }
    .lead {
      font-family: var(--font-body);
      font-size: clamp(17px, 1.5vw, 21px);
      line-height: 1.5; color: var(--text-secondary);
    }
    .body { font-size: 16px; line-height: 1.6; color: var(--text-primary); }
    .small { font-size: 14px; line-height: 1.5; color: var(--text-secondary); }
    .mono { font-family: var(--font-mono); font-size: 13px; letter-spacing: -0.01em; }

    .dark .lead, .darker .lead { color: var(--text-muted-on-navy); }
    .dark .body, .darker .body { color: var(--text-muted-on-navy); }
    .dark .small, .darker .small { color: var(--text-muted-on-navy); }
    .dark .display, .darker .display,
    .dark .h1, .darker .h1,
    .dark .h2, .darker .h2,
    .dark .h3, .darker .h3 { color: var(--text-on-navy); }

    .accent-y { color: var(--yellow-400); }

    /* ═══════════════════════════════════════════════════════════
       KICKER + CALLOUT + PILL (partagés)
       ═══════════════════════════════════════════════════════════ */
    .kicker {
      display: inline-flex; align-items: center; gap: 12px;
      font-family: var(--font-body);
      font-size: 12px; font-weight: 500; line-height: 1.4;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: var(--text-secondary);
    }
    .kicker::before {
      content: ""; width: 32px; height: 2px;
      background: var(--yellow-400); flex-shrink: 0;
    }
    .dark .kicker, .darker .kicker { color: var(--text-muted-on-navy); }
    .yellow .kicker { color: var(--navy-700); }
    .yellow .kicker::before { background: var(--navy-900); }

    .callout {
      padding: 18px 22px;
      border-left: 3px solid var(--yellow-400);
      background: var(--surface-100);
      border-radius: 0 var(--r-md) var(--r-md) 0;
      font-family: var(--font-body);
      font-size: 15px; line-height: 1.55;
      color: var(--text-primary);
    }
    .dark .callout, .darker .callout {
      background: rgba(255,255,255,0.05);
      color: var(--text-on-navy);
    }
    .callout strong { font-weight: 600; }

    .pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border-radius: 999px;
      background: var(--surface-100);
      color: var(--text-secondary);
      font-size: 12px;
      font-family: var(--font-mono);
      letter-spacing: 0.04em;
      border: 1px solid var(--border-subtle);
    }
    .dark .pill, .darker .pill {
      background: rgba(255,255,255,0.06);
      border-color: var(--border-on-navy);
      color: var(--text-muted-on-navy);
    }
    .pill.y { background: var(--yellow-400); color: var(--navy-900); border-color: var(--yellow-500); }

    /* ═══════════════════════════════════════════════════════════
       GRID HELPERS + STACKS
       ═══════════════════════════════════════════════════════════ */
    .grid { display: grid; gap: 16px; }
    .grid-2 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(3, 1fr); }
    .grid-4 { grid-template-columns: repeat(4, 1fr); }
    .gap-lg { gap: clamp(24px, 3vw, 40px); }
    @media (max-width: 900px) {
      .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
    }
    .stack { display: flex; flex-direction: column; }
    .stack-2 { gap: 8px; }
    .stack-4 { gap: 16px; }
    .stack-6 { gap: 24px; }

    .module-tag {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-tertiary);
      margin-bottom: 14px;
    }
    .dark .module-tag, .darker .module-tag { color: var(--text-muted-on-navy); }

    /* ═══════════════════════════════════════════════════════════
       ANIMATIONS — stagger fade
       ═══════════════════════════════════════════════════════════ */
    .slide.active .animate-item {
      animation: fadeUp 500ms var(--ease-out) both;
    }
    .slide.active .animate-item:nth-child(1) { animation-delay: 100ms; }
    .slide.active .animate-item:nth-child(2) { animation-delay: 180ms; }
    .slide.active .animate-item:nth-child(3) { animation-delay: 260ms; }
    .slide.active .animate-item:nth-child(4) { animation-delay: 340ms; }
    .slide.active .animate-item:nth-child(5) { animation-delay: 420ms; }
    .slide.active .animate-item:nth-child(6) { animation-delay: 500ms; }
    .slide.active .animate-item:nth-child(7) { animation-delay: 560ms; }
    .slide.active .animate-item:nth-child(8) { animation-delay: 620ms; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .slide, .slide.active .animate-item { transition: none; animation: none; }
      .slide.active .animate-item { opacity: 1; transform: none; }
    }

    /* Scrollbars */
    .slide::-webkit-scrollbar { width: 6px; }
    .slide::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 3px; }
    .slide.dark::-webkit-scrollbar-thumb, .slide.darker::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); }
  `.trim();
}

// JS de navigation (lit la longueur depuis le DOM)
function deckScript() {
  return `
    (function () {
      const slides = Array.from(document.querySelectorAll('.slide'));
      const total = slides.length;
      const counterCurr = document.getElementById('counterCurr');
      const counterTotal = document.getElementById('counterTotal');
      const progressBar = document.getElementById('progressBar');
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');

      counterTotal.textContent = String(total).padStart(2, '0');

      let current = 0;
      const hashStart = parseInt((location.hash || '').replace('#s', ''), 10);
      if (!isNaN(hashStart) && hashStart >= 1 && hashStart <= total) current = hashStart - 1;

      function go(i) {
        current = Math.max(0, Math.min(total - 1, i));
        slides.forEach((s, idx) => s.classList.toggle('active', idx === current));
        counterCurr.textContent = String(current + 1).padStart(2, '0');
        progressBar.style.width = ((current + 1) / total * 100) + '%';
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === total - 1;
        history.replaceState(null, '', '#s' + (current + 1));
      }

      document.addEventListener('keydown', (e) => {
        if (e.target.matches('input, textarea, [contenteditable="true"]')) return;
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); go(current + 1); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1); }
        else if (e.key === 'Home') { e.preventDefault(); go(0); }
        else if (e.key === 'End') { e.preventDefault(); go(total - 1); }
      });

      prevBtn.addEventListener('click', () => go(current - 1));
      nextBtn.addEventListener('click', () => go(current + 1));

      // Touch swipe
      let startX = null;
      document.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; });
      document.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
        startX = null;
      });

      go(current);
    })();
  `.trim();
}

/**
 * Génère le HTML complet du deck.
 * @param {object} deck — deck.json parsé
 * @param {string} slidesHtml — concaténation des <section.slide> de tous les templates
 * @param {string} templatesCss — CSS additionnel concaténé des templates
 * @returns {string}
 */
export function renderShell(deck, slidesHtml, templatesCss) {
  const fonts = TOKENS.typography.fontFamilies;
  return `<!DOCTYPE html>
<html lang="${(TOKENS.voice?.language) || 'fr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(deck.title || ('Présentation ' + (TOKENS.meta?.brand || '')).trim())}</title>
  <link rel="stylesheet" href="${fonts.display.import}">
  <link href="${fonts.body.import}" rel="stylesheet">
  <link href="${fonts.mono.import}" rel="stylesheet">
  <style>
${baseCss()}

${templatesCss}
  </style>
</head>
<body>

<div class="deck-progress"><div class="deck-progress-bar" id="progressBar"></div></div>
<div class="deck-corner"><span class="mark">${escapeHtml(((TOKENS.meta?.brand || 'S').trim().charAt(0) || 'S').toLowerCase())}</span> ${escapeHtml(deck.subject || TOKENS.meta?.brand || '')}</div>

<main id="deck">
${slidesHtml}
</main>

<nav class="deck-nav">
  <button id="prevBtn" aria-label="Précédente">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
  </button>
  <span class="deck-counter"><strong id="counterCurr">01</strong> / <span id="counterTotal">00</span></span>
  <button id="nextBtn" aria-label="Suivante">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
  </button>
</nav>

<script>
${deckScript()}
</script>

</body>
</html>
`;
}

function escapeHtml(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
