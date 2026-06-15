#!/usr/bin/env node
/**
 * validate-deck.mjs — validateur programmatique d'un deck.json.
 *
 * Usage : node scripts/validate-deck.mjs <deck.json>
 *
 * Vérifie :
 *   - Schema (champs requis par template)
 *   - Hard limits (cards ≤ 8, headers ≤ 4, etc.)
 *   - Voice (tutoiement détecté, anglicismes interdits, emoji)
 *   - Cohérence (numéros monotones, headers vs row length)
 *
 * Sortie :
 *   - Code de sortie 0 si tout va bien
 *   - Code 1 si erreurs critiques
 *   - Toujours imprimer un rapport JSON ou texte
 *
 * Ne modifie rien. Lecture seule.
 */

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');

// ─── Schemas par template ────────────────────────────────────────────────────
const SCHEMAS = {
  cover_hero:       { required: ['title'], arrays: { stats: { max: 3 } } },
  divider:          { required: ['num', 'title'], arrays: { tags: { max: 3 } } },
  agenda:           { required: ['title', 'items'], arrays: { items: { max: 7, item: ['title'] } } },
  quote_big:        { required: ['quote'], oneOf: { bg: ['yellow', 'navy'] } },
  content_text:     { required: ['title'], arrays: { sections: { max: 8 } } },
  comparison_table: { required: ['title', 'headers', 'rows'], custom: 'comparison_table' },
  process_flow:     { required: ['title', 'steps'], arrays: { steps: { max: 5, item: ['num', 'title'] } } },
  cards_grid:       { required: ['title', 'cards'], arrays: { cards: { max: 8 } } },
  code_block:       { required: ['title', 'prompt'], oneOf: { bg: ['dark', 'light'] } },
  exercise:         { required: ['title', 'steps'], arrays: { steps: { max: 8 } } },
  fiche_form:       { required: ['title', 'items'], arrays: { items: { max: 7 } } },
  cta_closing:      { required: ['title'], arrays: { bullets: { max: 5 } }, oneOf: { bg: ['yellow', 'navy'] } },
  // v2.1 — chantier 5
  bar_chart:        { required: ['title', 'data'], arrays: { data: { max: 8, item: ['label', 'value'] } } },
  timeline:         { required: ['title', 'milestones'], arrays: { milestones: { max: 6, item: ['title'] } } },
  agent_loop:       { required: ['title', 'nodes'], arrays: { nodes: { max: 4, item: ['title'] } } },
  device_mockup:    { required: ['title'], oneOf: { device: ['macbook', 'iphone'] }, arrays: { features: { max: 4 } } },
};

// ─── Listes voice (chargées depuis tokens.json) ──────────────────────────────
function loadVoiceRules() {
  const tokensPath = resolve(ROOT, 'design_system/tokens.json');
  if (!existsSync(tokensPath)) {
    return { language: 'fr', formality: 'vouvoiement', anglicismes: [], hyperboles: [], forbidden: [] };
  }
  const tokens = JSON.parse(readFileSync(tokensPath, 'utf-8'));
  const voice = tokens.voice || {};
  // Listes de repli (compat ascendante si tokens.voice est absent).
  const DEFAULT_ANGLICISMES = ['game-changer', 'pipeline', 'scale', 'growth', 'ownership', 'insights',
                               'stakeholders', 'delivery', 'mindset', 'leverage', 'empower', 'kickoff'];
  const DEFAULT_HYPERBOLES = ['révolutionner', 'magique', 'disrupter', 'incroyable', 'ultime', 'parfait',
                              'révolutionnaire', 'extraordinaire', '10×', '10x'];
  return {
    language: voice.language || 'fr',
    formality: voice.formality || 'vouvoiement',
    anglicismes: Array.isArray(voice.anglicismes) ? voice.anglicismes : DEFAULT_ANGLICISMES,
    hyperboles: Array.isArray(voice.hyperboles) ? voice.hyperboles : DEFAULT_HYPERBOLES,
    forbidden: tokens.forbidden || [],
  };
}

const VOICE = loadVoiceRules();

// Le check tutoiement ne s'applique qu'en français + vouvoiement attendu (sinon faux positifs).
const CHECK_TUTOIEMENT = VOICE.language === 'fr' && VOICE.formality === 'vouvoiement';

// Regex pour détecter le tutoiement français (exclut quelques cas légitimes : code_block templates, prénoms)
const TUTOIEMENT_REGEX = /\b(tu|toi|ton|ta|tes)\b/i;

// Emoji modernes uniquement (U+1F000+). Les "symboles/dingbats" (★ → ✓ etc.)
// sont des caractères typographiques légitimes en design Impulsion.
const EMOJI_REGEX = /[\u{1F300}-\u{1F9FF}\u{1FA00}-\u{1FAFF}]/u;

// ─── Validateurs ─────────────────────────────────────────────────────────────
class Validator {
  constructor() {
    this.critical = [];
    this.major = [];
    this.minor = [];
  }

  add(level, slideN, template, message, hint = null) {
    const entry = { slide: slideN, template, message };
    if (hint) entry.hint = hint;
    this[level].push(entry);
  }

  validate(deck) {
    const slides = deck.slides || [];
    if (!slides.length) {
      this.add('critical', '-', '-', 'Aucune slide dans le deck.json');
      return;
    }

    // Numérotation monotone
    let prev = 0;
    for (const slide of slides) {
      if (typeof slide.n !== 'number') {
        this.add('major', slide.n || '?', slide.template, 'Champ "n" manquant ou non numérique');
      } else if (slide.n <= prev) {
        this.add('minor', slide.n, slide.template, `Numéro non strictement croissant (précédent: ${prev})`);
      }
      prev = slide.n || prev;
    }

    // Validation par slide
    for (const slide of slides) {
      this.validateSlide(slide);
    }
  }

  validateSlide(slide) {
    const { n, template } = slide;

    if (!template) {
      this.add('critical', n, '?', 'Champ "template" manquant');
      return;
    }
    const schema = SCHEMAS[template];
    if (!schema) {
      this.add('critical', n, template, `Template inconnu (autorisés : ${Object.keys(SCHEMAS).join(', ')})`);
      return;
    }

    // Champs requis
    for (const field of schema.required) {
      if (slide[field] == null || (Array.isArray(slide[field]) && slide[field].length === 0)) {
        this.add('critical', n, template, `Champ requis manquant : "${field}"`);
      }
    }

    // oneOf (énum)
    if (schema.oneOf) {
      for (const [key, allowed] of Object.entries(schema.oneOf)) {
        if (slide[key] != null && !allowed.includes(slide[key])) {
          this.add('major', n, template, `Champ "${key}" doit être l'un de [${allowed.join(', ')}], reçu "${slide[key]}"`);
        }
      }
    }

    // Arrays avec limites
    if (schema.arrays) {
      for (const [key, rules] of Object.entries(schema.arrays)) {
        const arr = slide[key];
        if (!Array.isArray(arr)) continue;
        if (rules.max && arr.length > rules.max) {
          this.add('major', n, template, `Champ "${key}" : ${arr.length} items mais maximum recommandé = ${rules.max}`,
                   'Splitter en plusieurs slides ou réduire le contenu');
        }
        if (rules.item) {
          for (const [i, item] of arr.entries()) {
            for (const req of rules.item) {
              if (typeof item === 'object' && item[req] == null) {
                this.add('minor', n, template, `${key}[${i}]: champ "${req}" manquant`);
              }
            }
          }
        }
      }
    }

    // Custom : comparison_table — headers.length doit matcher chaque row
    if (schema.custom === 'comparison_table') {
      const headers = slide.headers || [];
      if (headers.length > 4) {
        this.add('major', n, template, `${headers.length} colonnes (max recommandé : 4)`,
                 'Splitter en 2 tableaux ou 2 slides');
      }
      const rows = slide.rows || [];
      if (rows.length > 10) {
        this.add('major', n, template, `${rows.length} lignes (max recommandé : 10)`,
                 'Tableau trop dense, l\'audience décroche');
      }
      for (const [i, row] of rows.entries()) {
        if (!Array.isArray(row)) {
          this.add('critical', n, template, `rows[${i}] doit être un array`);
        } else if (row.length !== headers.length) {
          this.add('critical', n, template,
                   `rows[${i}] a ${row.length} cellules, attendu ${headers.length} (=headers.length)`);
        }
      }
    }

    // Voice check sur les champs texte visibles
    this.checkVoice(slide);
  }

  checkVoice(slide) {
    const { n, template } = slide;
    const textFields = collectTextFields(slide);

    for (const { field, text } of textFields) {
      // Tutoiement (uniquement si la marque attend le vouvoiement ; exclure code_block où les prompts utilisent "tu")
      if (CHECK_TUTOIEMENT && template !== 'code_block' && TUTOIEMENT_REGEX.test(text)) {
        const match = text.match(TUTOIEMENT_REGEX);
        this.add('major', n, template, `Tutoiement détecté dans "${field}" : "${match[0]}"`,
                 'Vouvoiement systématique (cf. learnings.md)');
      }
      // Emoji
      if (EMOJI_REGEX.test(text)) {
        const match = text.match(EMOJI_REGEX);
        this.add('major', n, template, `Emoji détecté dans "${field}" : "${match[0]}"`,
                 'Aucun emoji dans le rendu final');
      }
      // Anglicismes
      for (const word of VOICE.anglicismes) {
        const re = new RegExp(`\\b${word}\\b`, 'i');
        if (re.test(text)) {
          this.add('major', n, template, `Anglicisme "${word}" dans "${field}"`,
                   `Remplacer par un équivalent français (cf. learnings.md)`);
        }
      }
      // Hyperboles
      for (const word of VOICE.hyperboles) {
        const re = new RegExp(`\\b${word}\\b`, 'i');
        if (re.test(text)) {
          this.add('minor', n, template, `Hyperbole "${word}" dans "${field}"`,
                   'Préférer un verbe d\'action concret (« accélère », « divise par X »)');
        }
      }
    }
  }
}

// ─── Helpers ────────────────────────────────────────────────────────────────
function collectTextFields(slide, prefix = '') {
  const out = [];
  for (const [key, value] of Object.entries(slide)) {
    if (['n', 'template', 'bg', 'cols', 'col_widths', 'alt', 'active', 'featured', 'id'].includes(key)) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      out.push({ field: path, text: value });
    } else if (Array.isArray(value)) {
      for (const [i, item] of value.entries()) {
        if (typeof item === 'string') out.push({ field: `${path}[${i}]`, text: item });
        else if (typeof item === 'object' && item !== null) {
          out.push(...collectTextFields(item, `${path}[${i}]`));
        }
      }
    } else if (typeof value === 'object' && value !== null) {
      out.push(...collectTextFields(value, path));
    }
  }
  return out;
}

// ─── Output ─────────────────────────────────────────────────────────────────
function printReport(validator, deckPath, jsonMode = false) {
  const total = validator.critical.length + validator.major.length + validator.minor.length;

  if (jsonMode) {
    console.log(JSON.stringify({
      deck: deckPath,
      critical: validator.critical,
      major: validator.major,
      minor: validator.minor,
      summary: { critical: validator.critical.length, major: validator.major.length, minor: validator.minor.length },
    }, null, 2));
    return;
  }

  console.log(`\n📋 Validation deck.json — ${deckPath}\n`);
  console.log(`Critique : ${validator.critical.length}  ·  Majeur : ${validator.major.length}  ·  Mineur : ${validator.minor.length}\n`);

  const sections = [
    { level: 'critical', icon: '🔴', label: 'Critique' },
    { level: 'major', icon: '🟠', label: 'Majeur' },
    { level: 'minor', icon: '🟡', label: 'Mineur' },
  ];

  for (const { level, icon, label } of sections) {
    const items = validator[level];
    if (!items.length) continue;
    console.log(`${icon} ${label} (${items.length})`);
    for (const it of items) {
      console.log(`  · slide ${String(it.slide).padStart(2)} [${it.template}] ${it.message}`);
      if (it.hint) console.log(`        → ${it.hint}`);
    }
    console.log();
  }

  if (total === 0) {
    console.log('✓ Aucune erreur détectée. Deck conforme au schéma et à la voice.');
  } else if (validator.critical.length > 0) {
    console.log('✗ Erreurs critiques — le rendu peut échouer.');
  } else {
    console.log('⚠ Erreurs non critiques — le rendu fonctionnera mais à corriger.');
  }
}

// ─── Run ─────────────────────────────────────────────────────────────────────
function main() {
  const deckArg = process.argv[2];
  const jsonMode = process.argv.includes('--json');
  if (!deckArg) {
    console.error('Usage: node scripts/validate-deck.mjs <deck.json> [--json]');
    process.exit(2);
  }
  const deckPath = resolve(deckArg);
  if (!existsSync(deckPath)) {
    console.error(`✗ deck.json introuvable : ${deckPath}`);
    process.exit(2);
  }

  let deck;
  try {
    deck = JSON.parse(readFileSync(deckPath, 'utf-8'));
  } catch (e) {
    console.error(`✗ deck.json invalide (JSON parse error) : ${e.message}`);
    process.exit(2);
  }

  const v = new Validator();
  v.validate(deck);
  printReport(v, deckArg, jsonMode);

  // Exit code : 0 si OK, 1 si critique, 0 sinon (warnings ne bloquent pas)
  process.exit(v.critical.length > 0 ? 1 : 0);
}

main();
