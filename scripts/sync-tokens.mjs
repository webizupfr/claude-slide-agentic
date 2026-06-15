#!/usr/bin/env node
/**
 * sync-tokens.mjs — génère colors_and_type.css + _base.css à partir de tokens.json.
 *
 * Usage : npm run sync-tokens
 *         (équivaut à : node scripts/sync-tokens.mjs)
 *
 * Sortie :
 *   - design_system/colors_and_type.css         (variables + types sémantiques)
 *   - COMPONENT-LIBRARY/_base.css                (variables + reset + utils)
 *   - design_system/DESIGN-TOKENS.generated.md   (table récapitulative pour humains)
 *
 * Idempotent. Doit être lancé après toute modification de tokens.json.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(SCRIPT_DIR, '..');
const TOKENS_PATH = resolve(ROOT, 'design_system/tokens.json');

if (!existsSync(TOKENS_PATH)) {
  console.error(`✗ tokens.json introuvable : ${TOKENS_PATH}`);
  process.exit(1);
}

const tokens = JSON.parse(readFileSync(TOKENS_PATH, 'utf-8'));

// ─── Helpers ────────────────────────────────────────────────────────────────
function colorValue(token) {
  // Préférer OKLCH si disponible (perceptuellement uniforme), sinon hex, sinon raw
  return token.oklch || token.hex || token.raw;
}

function hexValue(token) {
  // Pour _base.css on garde hex (compat large)
  return token.hex || token.raw;
}

const banner = `/* ═══════════════════════════════════════════════════════════════
 * GÉNÉRÉ AUTOMATIQUEMENT — NE PAS ÉDITER À LA MAIN.
 * Source : design_system/tokens.json
 * Commande : npm run sync-tokens
 * ═══════════════════════════════════════════════════════════════ */`;

// Ordres canoniques (Object.entries trie les clés numériques, on contourne)
const NAVY_ORDER = ['950', '900', '700', '500', '200', '100', '50'];
const YELLOW_ORDER = ['400', '500', '600'];
const SURFACE_ORDER = ['50', '100', '200'];
const TEXT_ORDER = ['primary', 'secondary', 'tertiary', 'onNavy', 'mutedOnNavy'];
const SEMANTIC_ORDER = ['success', 'error', 'warning', 'info'];
const BORDER_ORDER = ['subtle', 'strong', 'onNavy'];

function ordered(obj, order) {
  return order.filter(k => obj[k] !== undefined).map(k => [k, obj[k]]);
}

// ─── Générateur : colors_and_type.css (avec OKLCH) ───────────────────────────
function generateColorsCss() {
  const c = tokens.colors;
  const t = tokens.typography;
  const sp = tokens.spacing;
  const r = tokens.radii;
  const sh = tokens.shadows;
  const m = tokens.motion;
  const l = tokens.layout;

  return `${banner}

/* Fonts — web imports (prefer these when online) */
@import url("${t.fontFamilies.display.import}");
@import url("${t.fontFamilies.body.import}");
@import url("${t.fontFamilies.mono.import}");

:root {
  /* =========================================================
     COLORS — OKLCH (perceptually uniform)
     ========================================================= */

  /* Navy scale — primary brand dark */
${ordered(c.navy, NAVY_ORDER).map(([k, v]) => `  --navy-${k}: ${colorValue(v)};${v.role ? `   /* ${v.hex} — ${v.role} */` : ''}`).join('\n')}

  /* Yellow scale — brand accent, 10% of the view max */
${ordered(c.yellow, YELLOW_ORDER).map(([k, v]) => `  --yellow-${k}: ${colorValue(v)};${v.role ? `  /* ${v.hex} — ${v.role} */` : ''}`).join('\n')}

  /* Surface — neutrals tinted toward navy */
${ordered(c.surface, SURFACE_ORDER).map(([k, v]) => `  --surface-${k}: ${colorValue(v)};${v.role ? ` /* ${v.hex} — ${v.role} */` : ''}`).join('\n')}

  /* Text — semantic */
${ordered(c.text, TEXT_ORDER).map(([k, v]) => `  --text-${kebab(k)}: ${colorValue(v)};${v.role ? ` /* ${v.role} */` : ''}`).join('\n')}

  /* Semantic — success, error, warning, info */
${ordered(c.semantic, SEMANTIC_ORDER).map(([k, v]) => `  --color-${k}: ${colorValue(v)};${v.role ? ` /* ${v.hex} — ${v.role} */` : ''}`).join('\n')}

  /* Borders */
${ordered(c.border, BORDER_ORDER).map(([k, v]) => `  --border-${kebab(k)}: ${colorValue(v)};${v.role ? ` /* ${v.role} */` : ''}`).join('\n')}

  /* =========================================================
     TYPOGRAPHY
     ========================================================= */
  --font-display: ${t.fontFamilies.display.stack};
  --font-body:    ${t.fontFamilies.body.stack};
  --font-mono:    ${t.fontFamilies.mono.stack};

  /* =========================================================
     SPACING — ${sp.scale} scale
     ========================================================= */
${Object.entries(sp).filter(([k]) => k.startsWith('s') && k !== 'scale' && !k.startsWith('section')).map(([k, v]) => `  --${k.replace(/^s/, 's-')}: ${v};`).join('\n')}

  /* Sections (fluid) */
  --section-sm: ${sp.sectionSm};
  --section-md: ${sp.sectionMd};
  --section-lg: ${sp.sectionLg};
  --gutter-x:   ${sp.gutterX};

  /* Radii */
${Object.entries(r).map(([k, v]) => `  --r-${k}: ${v};`).join('\n')}

  /* Elevation */
${Object.entries(sh).map(([k, v]) => `  --shadow-${k}: ${v};`).join('\n')}

  /* Motion */
  --ease-out: ${m.ease.out};
${Object.entries(m.duration).map(([k, v]) => `  --dur-${k}: ${v};`).join('\n')}

  /* Max widths */
${Object.entries(l).map(([k, v]) => `  --mw-${k.replace(/^mw/, '').toLowerCase()}: ${v};`).join('\n')}
}

/* =========================================================
   BASE — body, links, lists
   ========================================================= */
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--surface-50);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
a { color: inherit; text-decoration: none; }
ul, ol { margin: 0; padding: 0; list-style: none; }
img, svg { display: block; max-width: 100%; }

/* =========================================================
   SEMANTIC TYPE ROLES
   ========================================================= */
${Object.entries(t.scale).map(([role, def]) => generateTypeRule(role, def)).join('\n\n')}

/* Kicker — éditorial avec filet jaune */
.kicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}
.kicker::before {
  content: "";
  display: inline-block;
  width: 32px;
  height: 2px;
  background: var(--yellow-400);
  flex-shrink: 0;
}
.kicker.on-dark { color: rgba(255,255,255,0.8); }

/* Mono — stack, code, URLs */
code, .t-mono {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: -0.01em;
}

/* =========================================================
   FORBIDDEN / ANTI-PATTERNS (documentation, not applied)
${tokens.forbidden.map(f => `   - ${f}`).join('\n')}
   ========================================================= */
`;
}

function generateTypeRule(role, def) {
  const selector = role === 'display' ? '.t-display, h1.display' : (role === 'body' ? 'p, .t-body' : `.t-${role}, h${role.match(/^h(\d)$/)?.[1] || ''}`).replace(/, $/, '');
  const fontFamily = `var(--font-${def.font})`;
  const tracking = def.tracking ? `\n  letter-spacing: ${def.tracking};` : '';
  const transform = def.transform ? `\n  text-transform: ${def.transform};` : '';
  return `${selector} {
  font-family: ${fontFamily};
  font-size: ${def.size};
  font-weight: ${def.weight};
  line-height: ${def.lineHeight};${tracking}${transform}
  color: var(--text-primary);
  margin: 0;
}`;
}

// ─── Générateur : _base.css (avec hex, compat composants) ────────────────────
function generateBaseCss() {
  const c = tokens.colors;
  const t = tokens.typography;
  const sp = tokens.spacing;
  const r = tokens.radii;
  const sh = tokens.shadows;
  const m = tokens.motion;
  const l = tokens.layout;

  return `${banner}
/* COMPONENT-LIBRARY / _base.css
   Variables Impulsion + classes utilitaires partagées.
   À importer dans chaque composant HTML standalone. */

@import url("${t.fontFamilies.display.import}");
@import url("${t.fontFamilies.body.import}");
@import url("${t.fontFamilies.mono.import}");

:root {
  /* ─── Navy scale ─── */
${ordered(c.navy, NAVY_ORDER).map(([k, v]) => `  --navy-${k}: ${hexValue(v)};`).join('\n')}

  /* ─── Yellow scale ─── */
${ordered(c.yellow, YELLOW_ORDER).map(([k, v]) => `  --yellow-${k}: ${hexValue(v)};`).join('\n')}

  /* ─── Surfaces (neutres tintés navy) ─── */
${ordered(c.surface, SURFACE_ORDER).map(([k, v]) => `  --surface-${k}: ${hexValue(v)};`).join('\n')}

  /* ─── Text ─── */
${ordered(c.text, TEXT_ORDER).map(([k, v]) => `  --text-${kebab(k)}: ${hexValue(v)};`).join('\n')}

  /* ─── Sémantiques ─── */
${ordered(c.semantic, SEMANTIC_ORDER).map(([k, v]) => `  --color-${k}: ${hexValue(v)};`).join('\n')}

  /* ─── Borders ─── */
${ordered(c.border, BORDER_ORDER).map(([k, v]) => `  --border-${kebab(k)}: ${hexValue(v)};`).join('\n')}

  /* ─── Fonts ─── */
  --font-display: ${t.fontFamilies.display.stack};
  --font-body:    ${t.fontFamilies.body.stack};
  --font-mono:    ${t.fontFamilies.mono.stack};

  /* ─── Spacing (${sp.scale} scale) ─── */
${Object.entries(sp).filter(([k]) => k.startsWith('s') && k !== 'scale' && !k.startsWith('section')).map(([k, v]) => `  --${k.replace(/^s/, 's-')}: ${v};`).join('\n')}

  /* ─── Sections (fluid) ─── */
  --section-sm: ${sp.sectionSm};
  --section-md: ${sp.sectionMd};
  --section-lg: ${sp.sectionLg};
  --gutter-x:   ${sp.gutterX};

  /* ─── Radii ─── */
${Object.entries(r).map(([k, v]) => `  --r-${k}: ${v};`).join('\n')}

  /* ─── Elevation ─── */
${Object.entries(sh).map(([k, v]) => `  --shadow-${k}: ${v};`).join('\n')}

  /* ─── Motion ─── */
  --ease-out: ${m.ease.out};
${Object.entries(m.duration).map(([k, v]) => `  --dur-${k}: ${v};`).join('\n')}

  /* ─── Max widths ─── */
${Object.entries(l).map(([k, v]) => `  --mw-${k.replace(/^mw/, '').toLowerCase()}: ${v};`).join('\n')}
}

/* ═══════════════════════════════════════════════════════════════
   RESET MINIMAL
   ═══════════════════════════════════════════════════════════════ */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--surface-50);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
a { color: inherit; text-decoration: none; }
ul, ol { margin: 0; padding: 0; list-style: none; }
img, svg { display: block; max-width: 100%; }
button { cursor: pointer; font: inherit; border: none; background: none; padding: 0; color: inherit; }

/* ═══════════════════════════════════════════════════════════════
   TYPOGRAPHIE — rôles sémantiques
   ═══════════════════════════════════════════════════════════════ */
h1, h2, h3, h4 { margin: 0; }

${Object.entries(t.scale).map(([role, def]) => generateBaseTypeRule(role, def)).join('\n')}

/* ═══════════════════════════════════════════════════════════════
   KICKER — éditorial avec filet jaune
   ═══════════════════════════════════════════════════════════════ */
.kicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}
.kicker::before {
  content: "";
  display: inline-block;
  width: 32px;
  height: 2px;
  background: var(--yellow-400);
  flex-shrink: 0;
}
.kicker.on-dark { color: rgba(255, 255, 255, 0.7); }

/* ═══════════════════════════════════════════════════════════════
   BUTTONS
   ═══════════════════════════════════════════════════════════════ */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 24px;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 15px;
  border-radius: var(--r-md);
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out);
}
.btn-primary { background: var(--yellow-400); color: var(--navy-900); }
.btn-primary:hover { background: var(--yellow-500); }
.btn-primary:active { background: var(--yellow-600); }
.btn-primary:focus-visible { outline: 2px solid var(--navy-900); outline-offset: 3px; }
.btn-outline {
  background: transparent;
  color: var(--navy-900);
  border: 1px solid rgba(26, 35, 53, 0.25);
}
.btn-outline:hover { background: var(--navy-900); color: var(--text-on-navy); border-color: var(--navy-900); }
.btn-outline.on-dark { color: var(--text-on-navy); border-color: rgba(255, 255, 255, 0.3); }
.btn-outline.on-dark:hover { background: rgba(255, 255, 255, 0.1); border-color: rgba(255, 255, 255, 0.5); color: var(--text-on-navy); }
.btn-lg { height: 56px; padding: 0 32px; font-size: 16px; }

/* ═══════════════════════════════════════════════════════════════
   CARDS
   ═══════════════════════════════════════════════════════════════ */
.card {
  background: white;
  border: 1px solid var(--border-subtle);
  border-radius: var(--r-xl);
  padding: clamp(28px, 3vw, 48px);
  transition:
    border-color var(--dur-base) var(--ease-out),
    box-shadow var(--dur-base) var(--ease-out);
}
.card:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-1);
}

/* ═══════════════════════════════════════════════════════════════
   BADGE / PILL
   ═══════════════════════════════════════════════════════════════ */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.4;
}
.badge-yellow { background: var(--yellow-400); color: var(--navy-900); }
.badge-neutral {
  background: var(--surface-100);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

/* ═══════════════════════════════════════════════════════════════
   GRID HELPERS
   ═══════════════════════════════════════════════════════════════ */
.container { max-width: var(--mw-content); margin-inline: auto; padding-inline: var(--gutter-x); }
.container-wide { max-width: var(--mw-wide); margin-inline: auto; padding-inline: var(--gutter-x); }

/* ═══════════════════════════════════════════════════════════════
   ANIMATIONS — stagger fade + translate
   ═══════════════════════════════════════════════════════════════ */
.animate-item {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 500ms var(--ease-out), transform 500ms var(--ease-out);
}
.animate-item.visible {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  .animate-item {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* ═══════════════════════════════════════════════════════════════
   DEMO WRAPPER (utilisé dans les composants standalone)
   ═══════════════════════════════════════════════════════════════ */
.demo {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--section-sm) var(--gutter-x);
}
`;
}

function generateBaseTypeRule(role, def) {
  // _base.css n'expose que les classes utilitaires .t-X
  const tracking = def.tracking ? `\n  letter-spacing: ${def.tracking};` : '';
  const transform = def.transform ? `\n  text-transform: ${def.transform};` : '';
  const color = role === 'small' || role === 'micro' ? 'var(--text-secondary)' : 'var(--text-primary)';
  return `.t-${role} {
  font-family: var(--font-${def.font});
  font-size: ${def.size};
  font-weight: ${def.weight};
  line-height: ${def.lineHeight};${tracking}${transform}
  color: ${color};
}`;
}

// ─── Générateur : DESIGN-TOKENS.generated.md (récap humain) ──────────────────
function generateMdTable() {
  const c = tokens.colors;
  const t = tokens.typography;
  let md = `${banner.replace(/\/\*|\*\//g, '').trim()}

# Design Tokens — Récap (généré)

Source canonique : [\`tokens.json\`](tokens.json)
Régénéré via : \`npm run sync-tokens\`
Dernière sync : ${new Date().toISOString().split('T')[0]}

## Couleurs

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
`;
  for (const [family, scales] of Object.entries(c)) {
    if (typeof scales !== 'object') continue;
    for (const [k, v] of Object.entries(scales)) {
      const hex = v.hex || '—';
      const oklch = v.oklch || v.raw || '—';
      const role = v.role || '';
      md += `| \`--${family}-${kebab(k)}\` | \`${hex}\` | \`${oklch}\` | ${role} |\n`;
    }
  }
  md += `\n## Typographie\n\n| Rôle | Famille | Taille | Poids | Line-height |\n|---|---|---|---|---|\n`;
  for (const [role, def] of Object.entries(t.scale)) {
    md += `| \`.t-${role}\` | ${t.fontFamilies[def.font].name} | \`${def.size}\` | ${def.weight} | ${def.lineHeight} |\n`;
  }
  md += `\n## Interdits (forbidden)\n\n${tokens.forbidden.map(f => `- ${f}`).join('\n')}\n`;
  return md;
}

// ─── Utils ──────────────────────────────────────────────────────────────────
function kebab(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase();
}

// ─── Run ─────────────────────────────────────────────────────────────────────
const targets = [
  { path: 'design_system/colors_and_type.css', content: generateColorsCss() },
  { path: 'COMPONENT-LIBRARY/_base.css',        content: generateBaseCss() },
  { path: 'design_system/DESIGN-TOKENS.generated.md', content: generateMdTable() },
];

let changed = 0;
for (const t of targets) {
  const fullPath = resolve(ROOT, t.path);
  const existing = existsSync(fullPath) ? readFileSync(fullPath, 'utf-8') : '';
  if (existing === t.content) {
    console.log(`  · ${t.path} — déjà à jour`);
  } else {
    writeFileSync(fullPath, t.content, 'utf-8');
    console.log(`  ✓ ${t.path} — régénéré`);
    changed++;
  }
}

console.log(`\n✓ sync-tokens terminé. ${changed}/${targets.length} fichiers mis à jour.`);
if (changed === 0) {
  console.log('  → Idempotence vérifiée. Rien à régénérer.');
}
