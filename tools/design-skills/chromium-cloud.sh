#!/usr/bin/env sh
# Adaptador para testes headless com fixtures confiáveis no executor Codex Cloud.
set -eu
chromium_executable=${CODEX_CHROMIUM_EXECUTABLE:-chromium}
exec "$chromium_executable" --no-sandbox "$@"
