#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[[ -f .env && -f librechat.yaml ]] || { echo 'Missing .env or librechat.yaml'; exit 1; }
awk '/^[A-Za-z_][A-Za-z0-9_]*=/{k=$0;sub(/=.*/,"",k);if(seen[k]++){print "Duplicate key: " k > "/dev/stderr";bad=1}}END{exit bad}' .env
docker compose -f docker-compose.prod.yml config --quiet
while IFS= read -r image; do
  case "$image" in *:latest|*:latest-*|*:dev) echo "Unqualified image: $image" >&2; exit 1;; esac
done < <(docker compose -f docker-compose.prod.yml config --images)
echo 'Preflight configuration checks passed; runtime tests still required.'
