#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# The shared hosting plan kills npm during dependency installation because of
# its memory limit. The application is built on the development machine and
# committed as a compressed standalone bundle instead.
BUNDLE="deploy/plesk-bundle.tar.gz"
if [[ ! -f "$BUNDLE" ]]; then
  echo "Prebuilt Plesk bundle was not found: $BUNDLE" >&2
  exit 1
fi

rm -rf dist
tar -xzf "$BUNDLE"

if [[ ! -f "dist/standalone/server.js" ]]; then
  echo "The Plesk bundle does not contain dist/standalone/server.js" >&2
  exit 1
fi

# Plesk serves existing public files directly before forwarding a request to
# Passenger. Publish Vinext's browser bundle at the document root so CSS,
# JavaScript, images and PDFs never depend on the Node process for delivery.
CLIENT_ROOT="dist/standalone/dist/client"
for public_dir in assets data documents icons images; do
  if [[ -d "$CLIENT_ROOT/$public_dir" ]]; then
    rm -rf "$public_dir"
    cp -a "$CLIENT_ROOT/$public_dir" "$public_dir"
  fi
done

for public_file in favicon.svg file.svg globe.svg logo-placeholder.svg window.svg; do
  if [[ -f "$CLIENT_ROOT/$public_file" ]]; then
    cp -f "$CLIENT_ROOT/$public_file" "$public_file"
  fi
done

# Passenger watches the restart marker inside the configured application root
# (/httpdocs/dist/standalone in Plesk), not the repository/document root.
mkdir -p dist/standalone/tmp
touch dist/standalone/tmp/restart.txt
