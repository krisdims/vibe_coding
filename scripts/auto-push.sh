#!/usr/bin/env bash
set -e

MSG="${1:-chore: update OurMoments}"

git add -A
if git diff --cached --quiet; then
  echo "Tidak ada perubahan baru untuk di-commit."
else
  git commit -m "$MSG"
fi
