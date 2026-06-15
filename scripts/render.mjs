#!/usr/bin/env node
/**
 * render.mjs — orchestrateur global : deck.json → index.html + presentation-editable.pptx.
 *
 * Usage :
 *   node scripts/render.mjs <deck.json> [output-dir]
 *
 * Si output-dir absent : utilise dirname(deck.json).
 * Produit dans output-dir/ :
 *   - index.html               (via scripts/render-html.mjs)
 *   - presentation-editable.pptx (via .claude/skills/slides-to-pptx-native/scripts/build-native.py)
 */

import { existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');

function main() {
  const deckArg = process.argv[2];
  if (!deckArg) {
    console.error('Usage: node scripts/render.mjs <deck.json> [output-dir]');
    process.exit(1);
  }
  const deckPath = resolve(deckArg);
  if (!existsSync(deckPath)) {
    console.error(`✗ deck.json introuvable : ${deckPath}`);
    process.exit(1);
  }
  const outDir = process.argv[3] ? resolve(process.argv[3]) : dirname(deckPath);
  mkdirSync(outDir, { recursive: true });
  const htmlOut = resolve(outDir, 'index.html');
  const pptxOut = resolve(outDir, 'presentation-editable.pptx');

  console.log(`▸ Pipeline unifié : deck.json → HTML + PPTX`);
  console.log(`  Deck : ${deckPath}`);
  console.log(`  Out  : ${outDir}\n`);

  // ─── 0. Validation programmatique ──
  console.log('═══ Phase 0/2 — Validation ═══');
  const validateResult = spawnSync('node', [
    resolve(HERE, 'validate-deck.mjs'),
    deckPath,
  ], { stdio: 'inherit' });
  if (validateResult.status === 1) {
    console.error('\n✗ Erreurs critiques détectées — render bloqué.');
    console.error('  Corrigez le deck.json puis relancez.');
    process.exit(1);
  }
  if (validateResult.status === 2) {
    console.error('\n✗ Validator a échoué (problème technique).');
    process.exit(1);
  }
  console.log('');

  // ─── 1. HTML ──
  console.log('═══ Phase 1/2 — HTML ═══');
  const htmlResult = spawnSync('node', [
    resolve(HERE, 'render-html.mjs'),
    deckPath,
    htmlOut,
  ], { stdio: 'inherit' });
  if (htmlResult.status !== 0) {
    console.error('\n✗ Échec de la génération HTML.');
    process.exit(1);
  }

  // ─── 2. PPTX ──
  console.log('\n═══ Phase 2/2 — PPTX éditable ═══');
  const buildPy = resolve(ROOT, '.claude/skills/slides-to-pptx-native/scripts/build-native.py');
  const pptxResult = spawnSync('python3', [buildPy, deckPath, pptxOut], { stdio: 'inherit' });
  if (pptxResult.status !== 0) {
    console.error('\n✗ Échec de la génération PPTX.');
    process.exit(1);
  }

  console.log('\n✓ Pipeline complet terminé.');
  console.log(`  HTML  : ${htmlOut}`);
  console.log(`  PPTX  : ${pptxOut}`);
  console.log(`  Open  : open "${htmlOut}" "${pptxOut}"`);
  console.log(`\n  Pour un audit qualitatif : invoquer @design-reviewer sur ${outDir}`);
}

main();
