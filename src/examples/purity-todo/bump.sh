#!/bin/bash

# Increments the minor version of Purity Todo in the manifest and in the cache name of the service worker, and sets the release date in the manifest.

cd "$(dirname "$0")"

manifest=manifest.json
service_worker=purity-todo.sw.js

current=$(grep -oE 'Purity Todo [0-9]+\.[0-9]+' $manifest | grep -oE '[0-9]+\.[0-9]+')
next="${current%.*}.$((${current#*.} + 1))"

if ! grep -q "@$current\`" $service_worker; then
  echo "$service_worker does not hold the version $current of $manifest."
  exit 1
fi

perl -pi -e "s/Purity Todo \Q$current\E\"/Purity Todo $next\"/" $manifest
perl -pi -e "s/\@\Q$current\E\`/\@$next\`/" $service_worker
perl -pi -e "s/\"release_date\": \"[^\"]*\"/\"release_date\": \"$(date +%F)\"/" $manifest

echo "Purity Todo: $current → $next"
