#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 || -e "$1" || -L "$1" ]]; then
  printf 'Give the lab a new folder name, for example: npm run lab:debug -- ../academy-w7p2\n' >&2
  exit 1
fi

starter=$(git rev-parse --show-toplevel)
# Use the committed infrastructure from the current Starter checkout.
revision=$(git rev-parse HEAD)
lab_revision=b191f224f065c7a6c3d0335c486be40639ca8f6b
git clone --no-hardlinks --no-checkout "$starter" "$1"
git -C "$1" fetch --no-tags https://github.com/Blockchain-NTU-SG/academy-builder-starter.git "$lab_revision"
git -C "$1" switch -c w7p2 "$lab_revision"
git -C "$1" restore --source="$revision" -- .devcontainer scripts/setup.mjs scripts/doctor.mjs scripts/open-debug-lab.sh package.json package-lock.json vite.config.ts
git -C "$1" submodule update --init --recursive
git -C "$1" remote remove origin
printf 'Created %s on branch w7p2. The Starter checkout and lab source were preserved.\n' "$1"
