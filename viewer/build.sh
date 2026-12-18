#!/bin/sh
# From viewer/ with esbuild 0.25.0 in PATH
set -eu
esbuild pose.js --bundle --format=esm --minify --alias:three/addons=. --alias:three=./three.module.js --outfile=renderer.js
esbuild tfcc.js --loader:.glb=binary --bundle --format=esm --minify --alias:three/addons=. --alias:three=./three.module.js --outfile=wrist.js
