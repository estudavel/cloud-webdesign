# Carregue com source em um terminal Bash do Codex Cloud.
design_tools_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
design_cache_dir="$(cd -- "$design_tools_dir/../.." && pwd -P)/.cache/design-skills"
mkdir -p "$design_cache_dir/chromium-config"

export npm_config_cache="$design_cache_dir/npm"
export XDG_CACHE_HOME="$design_cache_dir/xdg"
export XDG_DATA_HOME="$design_cache_dir/data"
export XDG_STATE_HOME="$design_cache_dir/state"
export PIP_CACHE_DIR="$design_cache_dir/pip"
export XDG_CONFIG_HOME="$design_cache_dir/chromium-config"
export CODEX_CHROMIUM_EXECUTABLE="${CODEX_CHROMIUM_EXECUTABLE:-$(command -v chromium)}"
export CHROME_PATH="$design_tools_dir/chromium-cloud.sh"
export HALLMARK_PUPPETEER="$design_tools_dir"
export IMPECCABLE_HOME="$design_cache_dir/impeccable"
export IMPECCABLE_NO_TELEMETRY=1
export ARCHIFY_UPDATE_CHECK_DISABLED=1
export ARCHIFY_UPDATE_NOTICE_DISABLED=1

unset design_tools_dir design_cache_dir
