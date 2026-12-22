#!/usr/bin/env bash
# Builds the previous site (branch classic-v1) into out/classic, where the quiet footer link points.
# Usage: scripts/classic.sh <checkout-of-classic-v1>   (run after `npm run build`)
set -euo pipefail
src=${1:?path to a checkout of the classic-v1 branch}
out="$(cd "$(dirname "$0")/.." && pwd)/out"
test -d "$out"
cd "$src"
sed -i "s#^const basePath = .*#const basePath = '/raunaq-portfolio/classic';#" next.config.js
npm ci --no-audit --no-fund
npm run build
rm -rf "$out/classic"
cp -r out "$out/classic"
# Search engines should land on the current site.
find "$out/classic" -name '*.html' -exec sed -i '0,/<head>/s#<head>#<head><meta name="robots" content="noindex">#' {} +
