#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${1:-https://github.com/machine001-code/msim-living-campus.git}"

if ! command -v git >/dev/null 2>&1; then
  echo "Git is required. Install Git and retry." >&2
  exit 1
fi

if [ ! -d .git ]; then
  git init -b main
fi

git add .
if ! git diff --cached --quiet; then
  git commit -m "Initial MSIM alpha prototype"
fi

git branch -M main
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

git push -u origin main
