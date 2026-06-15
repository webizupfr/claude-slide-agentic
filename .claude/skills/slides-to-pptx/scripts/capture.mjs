#!/usr/bin/env node
/**
 * capture.mjs — capture chaque slide d'une présentation Impulsion en PNG 1920×1080
 * et extrait le texte visible pour les notes orateur PPTX.
 *
 * Usage : node capture.mjs <project-dir>
 *   <project-dir> doit contenir index.html
 *   Sortie : <project-dir>/_capture/slide-NN.png + texts.json
 */

import { chromium } from 'playwright';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const WIDTH = 1920;
const HEIGHT = 1080;
const WAIT_AFTER_NAV_MS = 800; // laisser le fade stagger se terminer

function pad(n, w = 2) {
  return String(n).padStart(w, '0');
}

async function main() {
  const projectArg = process.argv[2];
  if (!projectArg) {
    console.error('Usage: node capture.mjs <project-dir>');
    process.exit(1);
  }

  const projectDir = resolve(projectArg);
  const indexPath = join(projectDir, 'index.html');
  if (!existsSync(indexPath)) {
    console.error(`✗ index.html introuvable dans ${projectDir}`);
    process.exit(1);
  }

  const captureDir = join(projectDir, '_capture');
  await rm(captureDir, { recursive: true, force: true });
  await mkdir(captureDir, { recursive: true });

  console.log(`▸ Lancement de Chromium…`);
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce', // évite que les animations interfèrent
  });
  const page = await context.newPage();

  const fileUrl = pathToFileURL(indexPath).href;
  console.log(`▸ Ouverture : ${fileUrl}`);
  await page.goto(fileUrl, { waitUntil: 'networkidle' });

  // Attendre que les polices web soient chargées (sinon premier render = fallback)
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const slideCount = await page.evaluate(() => document.querySelectorAll('.slide').length);
  console.log(`▸ ${slideCount} slides détectées.`);

  const texts = [];

  for (let i = 1; i <= slideCount; i++) {
    // Navigation via hash + appel direct du JS go()
    await page.evaluate((n) => {
      const slides = document.querySelectorAll('.slide');
      slides.forEach((s, idx) => s.classList.toggle('active', idx === (n - 1)));
      const counter = document.getElementById('counterCurr');
      if (counter) counter.textContent = String(n).padStart(2, '0');
      const bar = document.getElementById('progressBar');
      if (bar) bar.style.width = (n / slides.length * 100) + '%';
      location.hash = '#s' + n;
    }, i);

    await page.waitForTimeout(WAIT_AFTER_NAV_MS);

    const filename = `slide-${pad(i, 2)}.png`;
    const filepath = join(captureDir, filename);
    await page.screenshot({ path: filepath, fullPage: false, type: 'png' });

    const slideText = await page.evaluate((n) => {
      const slide = document.querySelectorAll('.slide')[n - 1];
      if (!slide) return '';
      // Cloner et nettoyer : retirer SVG, scripts, nav, decorations
      const clone = slide.cloneNode(true);
      clone.querySelectorAll('svg, script, style, .deck-nav, .deck-progress, .deck-corner, .perroquet-art .stack-words').forEach(el => el.remove());
      // innerText respecte la mise en forme visuelle (sauts de ligne)
      const txt = (clone.innerText || clone.textContent || '').trim();
      // Compacter les sauts multiples
      return txt.replace(/\n{3,}/g, '\n\n');
    }, i);

    texts.push({
      slide: i,
      file: filename,
      text: slideText,
    });

    process.stdout.write(`  · slide ${pad(i, 2)}/${slideCount} capturée\r`);
  }

  console.log(`\n▸ Écriture de texts.json`);
  await writeFile(
    join(captureDir, 'texts.json'),
    JSON.stringify({ width: WIDTH, height: HEIGHT, count: slideCount, slides: texts }, null, 2),
    'utf-8'
  );

  await browser.close();
  console.log(`✓ Capture terminée : ${captureDir}`);
}

main().catch((err) => {
  console.error('✗ Erreur capture :', err.message);
  process.exit(1);
});
