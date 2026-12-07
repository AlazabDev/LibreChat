#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[[ -f .env && -f librechat.yaml ]] || { echo 'Missing .env or librechat.yaml'; exit 1; }
awk '/^[A-Za-z_][A-Za-z0-9_]*=/{k=$0;sub(/=.*/,"",k);if(seen[k]++){print "Duplicate key: " k > "/dev/stderr";bad=1}}END{exit bad}' .env
docker compose -f docker-compose.prod.yml config --quiet
images=$(docker compose -f docker-compose.prod.yml config --images)
[[ -n "$images" ]] || { echo 'No images resolved' >&2; exit 1; }
while IFS= read -r image; do
  if [[ "$image" =~ @sha256:[a-f0-9]{64}$ ]]; then continue; fi
  tag=${image##*:}
  if [[ "$image" != *:* || "$tag" == */* || "$tag" =~ ^(latest|dev|main|master|nightly|edge)([-._].*)?$ ]]; then
    echo "Unqualified image: $image" >&2; exit 1
  fi
done <<< "$images"
echo 'Preflight configuration checks passed; runtime tests still required.'
