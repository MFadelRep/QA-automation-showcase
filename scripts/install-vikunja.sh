#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
version=v2.8.0
sha256=0b6ba2934bd432eefaa4209b0f96d20b7f7cd7f7be0269dd79071979c4363423
asset="vikunja-${version}-linux-amd64-full.zip"
destination=".vikunja/${version}"
mkdir -p "$destination"
download="$(mktemp -d)"
trap 'rm -rf "$download"' EXIT
curl --fail --silent --show-error --location --retry 3 \
  "https://github.com/go-vikunja/vikunja/releases/download/${version}/${asset}" \
  --output "$download/$asset"
printf '%s  %s\n' "$sha256" "$download/$asset" | sha256sum --check
unzip -o "$download/$asset" -d "$destination"
