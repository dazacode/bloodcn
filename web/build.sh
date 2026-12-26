#!/bin/sh
# Builds the bloodcn gallery for the browser into docs/demo/surface.wasm.
# Needs wasm-ld: `brew install lld`, or set BLOOD_WASM_LD to any wasm-ld binary.
set -e
cd "$(dirname "$0")/.."
blood build web --emit cdylib --target wasm32-unknown-unknown -o docs/demo/surface.wasm
ls -l docs/demo/surface.wasm
