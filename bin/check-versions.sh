#!/bin/bash

# Fails when the library or Purity Todo differs from the base branch and its version does not.

base=${1:-origin/main}
todo=src/examples/purity-todo
status=0

if ! git diff --cached --quiet "$base" -- src/purity.ts &&
  ! git diff --cached "$base" -- package.json | grep -q '^[+-] *"version"'; then
  echo "⚠️  src/purity.ts changed, and the version in package.json did not. See CONTRIBUTING.md, Versions."
  status=1
fi

if ! git diff --cached --quiet "$base" -- $todo &&
  ! git diff --cached "$base" -- $todo/manifest.json | grep -q '^[+-] *"name"'; then
  echo "⚠️  $todo changed, and its version did not. Run: bash $todo/bump.sh"
  status=1
fi

exit $status
