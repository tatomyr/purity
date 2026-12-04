#!/bin/bash

# Increments the minor version of Purity Todo and sets the release date in the manifest.

cd "$(dirname "$0")"

manifest=manifest.json

current=$(grep -oE 'Purity Todo [0-9]+\.[0-9]+' $manifest | grep -oE '[0-9]+\.[0-9]+')
next="${current%.*}.$((${current#*.} + 1))"

perl -pi -e "s/Purity Todo \Q$current\E\"/Purity Todo $next\"/" $manifest
perl -pi -e "s/\"release_date\": \"[^\"]*\"/\"release_date\": \"$(date +%F)\"/" $manifest

echo "Purity Todo: $current → $next"
