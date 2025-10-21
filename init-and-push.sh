
#!/usr/bin/env bash
set -euo pipefail
if [[ "$#" -lt 1 ]]; then
  echo "Usage: ./init-and-push.sh <remote-url>  OR  ./init-and-push.sh --gh <repo-name> [--private]"
  exit 1
fi
if [[ "$1" == "--gh" ]]; then
  if ! command -v gh >/dev/null 2>&1; then
    echo "GitHub CLI (gh) not found."
    exit 1
  fi
  NAME="${2:?repo name required}"
  VIS="--public"
  if [[ "${3:-}" == "--private" ]]; then VIS="--private"; fi
  git init -b main
  git add .
  git commit -m "chore: initial commit (zustand wizard clean)"
  gh repo create "$NAME" $VIS --source=. --remote=origin --push
  exit 0
fi
REMOTE="$1"
git init -b main
git add .
git commit -m "chore: initial commit (zustand wizard clean)"
git remote add origin "$REMOTE"
git push -u origin main
