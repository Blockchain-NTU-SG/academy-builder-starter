#!/usr/bin/env bash
set -euo pipefail

if [[ ! -x "$HOME/.foundry/bin/foundryup" ]]; then
  curl --fail --silent --show-error --location https://foundry.paradigm.xyz | bash
fi
export PATH="$HOME/.foundry/bin:$PATH"
foundryup --install v1.8.4

git submodule update --init --recursive
npm ci
npm run setup
npm run doctor
