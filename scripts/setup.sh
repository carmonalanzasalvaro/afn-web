#!/bin/bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "Setting up landing project..."
echo "  ℹ️  This project links .opencode from the monorepo root, so there are no submodules to initialize."

if [ ! -f ".opencode/skills/new-landing/SKILL.md" ]; then
  echo "  ❌ .opencode/skills/new-landing/SKILL.md not found."
  echo "     Verify the .opencode symlink points to a valid shared runtime before continuing."
  exit 1
fi

if command -v bun >/dev/null 2>&1; then
  echo "→ Installing dependencies (bun)..."
  bun install --legacy-peer-deps || bun install
else
  echo "  ⚠️  bun not found in PATH. Install bun (https://bun.sh) and re-run."
fi

if [ "${BOOTSTRAP_SKIP_CONFIG_COPY:-0}" = "1" ]; then
  echo "→ BOOTSTRAP_SKIP_CONFIG_COPY=1 set. Skipping shared .opencode/config.toml creation."
elif [ ! -f ".opencode/config.toml" ]; then
  if [ -f ".opencode/config.example.toml" ]; then
    echo "→ Shared config not found. Creating .opencode/config.toml from the shared example..."
    cp .opencode/config.example.toml .opencode/config.toml
    echo "  ⚠️  Fill credentials once in the monorepo shared runtime: .opencode/config.toml"
  else
    echo "  ⚠️  No config.example.toml found in .opencode/. Set VERTEX_API_KEY,"
    echo "     VERTEX_PROJECT, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY env vars instead."
  fi
else
  echo "→ Shared .opencode/config.toml already present. This project uses it through the symlink."
fi

echo ""
echo "✓ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Confirm shared .opencode/config.toml has credentials (if not already configured)"
echo "  2. Open OpenCode in this directory"
echo "  3. Run /new-landing or the specific skill you need"
echo "  4. Run: bun run dev"
