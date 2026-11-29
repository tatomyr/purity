#!/bin/sh

bash bin/debts.sh

# Warn when the library changed and its version did not
if ! git diff --cached --quiet origin/main -- src/purity.ts &&
  ! git diff --cached origin/main -- package.json | grep -q '"version"'; then
  echo "⚠️  src/purity.ts changed, and the version in package.json did not. See CONTRIBUTING.md, Versions."
fi
