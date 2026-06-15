#!/usr/bin/env node
/**
 * render-html.mjs — produit index.html à partir d'un deck.json.
 *
 * Usage : node scripts/render-html.mjs <deck.json> [output.html]
 *
 * Cherche le template correspondant à chaque slide dans scripts/html-templates/,
 * concatène les <section.slide>, collecte le CSS unique par type de template,
 * et passe tout au _shell.mjs pour produire le fichier final.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = resolve(HERE, 'html-templates');

const KNOWN_TEMPLATES = [
  'cover_hero', 'divider', 'agenda', 'quote_big', 'content_text',
  'comparison_table', 'process_flow', 'cards_grid', 'code_block',
  'exercise', 'fiche_form', 'cta_closing',
  // v2.1 — chantier 5
  'bar_chart', 'timeline', 'agent_loop', 'device_mockup',
];

async function loadTemplate(name) {
  if (!KNOWN_TEMPLATES.includes(name)) {
    throw new Error(`Template inconnu : '${name}'. Disponibles : ${KNOWN_TEMPLATES.join(', ')}`);
  }
  const path = resolve(TEMPLATES_DIR, `${name}.mjs`);
  if (!existsSync(path)) {
    throw new Error(`Template fichier manquant : ${path}`);
  }
  return await import(pathToFileURL(path).href);
}

async function main() {
  const deckArg = process.argv[2];
  if (!deckArg) {
    console.error('Usage: node scripts/render-html.mjs <deck.json> [output.html]');
    process.exit(1);
  }
  const deckPath = resolve(deckArg);
  if (!existsSync(deckPath)) {
    console.error(`✗ deck.json introuvable : ${deckPath}`);
    process.exit(1);
  }

  const outPath = process.argv[3]
    ? resolve(process.argv[3])
    : resolve(dirname(deckPath), 'index.html');

  const deck = JSON.parse(readFileSync(deckPath, 'utf-8'));
  const slidesData = deck.slides || [];
  if (!slidesData.length) {
    console.error('✗ Aucune slide dans le deck.json');
    process.exit(1);
  }

  console.log(`▸ ${slidesData.length} slides à rendre en HTML`);
  console.log(`  Deck : ${deck.title || '(sans titre)'}`);
  console.log(`  Out  : ${outPath}`);

  const { renderShell } = await import(pathToFileURL(resolve(TEMPLATES_DIR, '_shell.mjs')).href);

  const slidesHtmlParts = [];
  const cssByTemplate = new Map();
  const errors = [];

  for (const slide of slidesData) {
    const tpl = slide.template;
    if (!tpl) {
      errors.push(`slide ${slide.n}: template manquant`);
      continue;
    }
    try {
      const mod = await loadTemplate(tpl);
      slidesHtmlParts.push(mod.render(slide));
      if (!cssByTemplate.has(tpl) && mod.css) {
        cssByTemplate.set(tpl, mod.css);
      }
      console.log(`  · slide ${String(slide.n).padStart(2)} → ${tpl}`);
    } catch (err) {
      errors.push(`slide ${slide.n} (${tpl}): ${err.message}`);
      console.error(`  ✗ slide ${slide.n} (${tpl}) — ${err.message}`);
    }
  }

  const templatesCss = Array.from(cssByTemplate.entries())
    .map(([name, css]) => `/* ─── ${name} ─── */\n${css}`)
    .join('\n\n');

  const html = renderShell(deck, slidesHtmlParts.join('\n\n'), templatesCss);
  writeFileSync(outPath, html, 'utf-8');

  const sizeKb = (Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1);
  console.log(`✓ HTML écrit : ${outPath}`);
  console.log(`  Taille : ${sizeKb} Ko · ${slidesData.length} slides · ${cssByTemplate.size} templates utilisés`);

  if (errors.length) {
    console.error(`\n⚠ ${errors.length} erreurs :`);
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
}

main().catch(err => {
  console.error(`✗ ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});
