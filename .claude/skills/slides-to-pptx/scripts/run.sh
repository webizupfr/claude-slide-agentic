#!/usr/bin/env bash
# run.sh — orchestrateur : check deps + capture + assemblage PPTX
# Usage : bash run.sh <project-dir>

set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: bash run.sh <project-dir>" >&2
  echo "  Ex : bash run.sh PROJECTS/2026-05-22_atelier-ia-creation-entreprise/" >&2
  exit 1
fi

PROJECT_DIR="$1"
SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INDEX="$PROJECT_DIR/index.html"

if [[ ! -f "$INDEX" ]]; then
  echo "✗ index.html introuvable : $INDEX" >&2
  exit 1
fi

echo "▸ Conversion HTML → PPTX"
echo "  Source : $INDEX"
echo "  Skill  : $SKILL_DIR"
echo ""

# ─── 1. Check / install Node deps (playwright) ───────────────────────────────
NEED_NODE_INSTALL=0
if ! node -e "require('playwright')" >/dev/null 2>&1; then
  NEED_NODE_INSTALL=1
fi

if [[ "$NEED_NODE_INSTALL" -eq 1 ]]; then
  echo "▸ Installation de Playwright (première utilisation)…"
  cd "$SKILL_DIR"
  npm install --silent
  # Télécharge uniquement Chromium (pas tous les browsers) pour gagner du temps
  npx --yes playwright install chromium
  cd - >/dev/null
fi

# ─── 2. Check / install Python deps (python-pptx) ────────────────────────────
if ! python3 -c "import pptx" >/dev/null 2>&1; then
  echo "▸ Installation de python-pptx (première utilisation)…"
  pip3 install --user --quiet -r "$SKILL_DIR/requirements.txt"
fi

# ─── 3. Capture Playwright ───────────────────────────────────────────────────
echo ""
echo "▸ Phase 1/2 — Capture des slides en PNG"
cd "$SKILL_DIR"
NODE_PATH="$SKILL_DIR/node_modules" node scripts/capture.mjs "$(cd - >/dev/null && pwd)/$PROJECT_DIR"
cd - >/dev/null

# ─── 4. Build PPTX ────────────────────────────────────────────────────────────
echo ""
echo "▸ Phase 2/2 — Assemblage du PPTX"
python3 "$SKILL_DIR/scripts/build-pptx.py" "$PROJECT_DIR"

# ─── 5. Récap ────────────────────────────────────────────────────────────────
echo ""
echo "✓ Terminé."
echo "  Fichier : $PROJECT_DIR/presentation.pptx"
echo "  Ouvrir  : open \"$PROJECT_DIR/presentation.pptx\""
