/**
 * _shared.mjs — utilitaires partagés par tous les templates HTML.
 */

export function escapeHtml(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Échappe HTML mais laisse les `<em>`, `<strong>` et `<br>` simples passer
 * (utile pour les leads / callouts où on autorise emphase basique).
 */
export function escapeHtmlLight(s) {
  if (s == null) return '';
  const escaped = escapeHtml(s);
  return escaped
    .replace(/&lt;(\/?)(em|strong|br)&gt;/g, '<$1$2>')
    .replace(/&lt;br ?\/&gt;/g, '<br>');
}

/**
 * Wraps "kicker" markup.
 */
export function kicker(text, onDark = false) {
  if (!text) return '';
  const cls = onDark ? 'kicker on-dark' : 'kicker';
  return `<span class="${cls} animate-item">${escapeHtml(text)}</span>`;
}

/**
 * Wraps "callout" cartouche.
 */
export function callout(text) {
  if (!text) return '';
  return `<div class="callout animate-item" style="margin-top:24px; max-width:80ch;">${escapeHtmlLight(text)}</div>`;
}

/**
 * Découpe un title en before + accent + after.
 * Retourne {before, accent, after} ou {full} si pas d'accent.
 */
export function splitAccent(title, accent) {
  if (!title) return { full: '' };
  if (!accent || !title.includes(accent)) return { full: title };
  const i = title.indexOf(accent);
  return {
    before: title.substring(0, i),
    accent,
    after: title.substring(i + accent.length),
  };
}
