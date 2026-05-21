#!/usr/bin/env bash
set -euo pipefail

# Creates the GitHub repo, pushes, and links a new Vercel project.
# Prerequisites: gh auth login, vercel login

REPO_OWNER="${REPO_OWNER:-czebs-upsurge}"
REPO_NAME="${REPO_NAME:-va-peptides}"
VERCEL_PROJECT="${VERCEL_PROJECT:-va-peptides}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

GH="${GH:-gh}"
if ! command -v "$GH" >/dev/null 2>&1; then
  echo "Install GitHub CLI: https://cli.github.com"
  exit 1
fi

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "Run: gh auth login"
  exit 1
fi

if ! command -v vercel >/dev/null 2>&1; then
  echo "Install Vercel CLI: npm i -g vercel"
  exit 1
fi

echo "→ Creating GitHub repo ${REPO_OWNER}/${REPO_NAME}..."
"$GH" repo create "${REPO_OWNER}/${REPO_NAME}" \
  --private \
  --source=. \
  --remote=origin \
  --push \
  --description "VA Health & Wellness peptides storefront (Next.js)"

echo "→ Linking Vercel project (root directory: peptides)..."
cd peptides
vercel link --yes --project="${VERCEL_PROJECT}" 2>/dev/null || vercel link --project="${VERCEL_PROJECT}"

echo "→ Setting production env vars (edit if your domain differs)..."
vercel env add NEXT_PUBLIC_APP_URL production <<< "https://peptides.vahealthandwellness.com" || true
vercel env add NEXT_PUBLIC_MARKETING_SITE_URL production <<< "https://vahealthandwellness.com" || true

echo "→ Deploying to production..."
vercel deploy --prod

echo ""
echo "Done."
echo "  GitHub: https://github.com/${REPO_OWNER}/${REPO_NAME}"
echo "  Add your domain in Vercel → Project Settings → Domains"
