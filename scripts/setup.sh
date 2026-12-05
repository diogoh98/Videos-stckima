#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILL="$ROOT/.agents/skills/directing-stickman-videos"
COMMIT=c39778a8cb77a30fe83b57db23711d1ba4850ab8
# Keep npm's cache in the project when the caller has not chosen one. Cloud
# home directories can be read-only; npm_config_cache remains overridable.
if [[ -z "${npm_config_cache:-}" && -z "${NPM_CONFIG_CACHE:-}" ]]; then
  export npm_config_cache="$ROOT/.cache/npm"
fi
if [[ "${1:-}" == --system ]]; then
  command -v apt-get >/dev/null || { echo 'apt-get indisponível; instale os pacotes manualmente.' >&2; exit 1; }
  sudo apt-get update
  sudo apt-get install -y ffmpeg chromium fonts-dejavu-core fonts-noto-core python3 python3-venv python3-pip git rclone
elif [[ $# -gt 0 ]]; then echo 'Uso: setup.sh [--system]' >&2; exit 2; fi
for cmd in git node npm python3 ffmpeg ffprobe; do command -v "$cmd" >/dev/null || { echo "Dependência ausente: $cmd" >&2; exit 1; }; done
node -e 'if(Number(process.versions.node.split(".")[0])<20)process.exit(1)' || { echo 'Node >= 20 é necessário.' >&2; exit 1; }
if [[ ! -e "$SKILL" ]]; then
  if [[ -n "${STICKMAN_SNAPSHOT_ZIP:-}" ]]; then
    python3 "$ROOT/scripts/restaurar_skill.py" "$STICKMAN_SNAPSHOT_ZIP" "$SKILL"
  else
    TMP="$(mktemp -d)"
    trap 'rm -rf -- "$TMP"' EXIT
    git init -q "$TMP/source"
    git -C "$TMP/source" remote add origin https://github.com/kaomei/stickman-video-director.git
    git -C "$TMP/source" fetch --depth 1 origin "$COMMIT"
    git -C "$TMP/source" checkout --detach FETCH_HEAD
    test -f "$TMP/source/skills/directing-stickman-videos/SKILL.md"
    mkdir -p "$(dirname "$SKILL")"
    cp -a "$TMP/source/skills/directing-stickman-videos" "$SKILL"
    printf '%s\n' "$COMMIT" > "$SKILL/.upstream-revision"
    echo 'ATENÇÃO: versão pública fixada; não equivale automaticamente à instalação local personalizada.'
  fi
elif [[ ! -f "$SKILL/SKILL.md" ]]; then
  echo "Destino ocupado por arquivo incompleto: $SKILL" >&2; exit 1
else
  echo 'Skill existente preservada; confira sua versão e procedência.'
fi
npm --prefix "$SKILL" ci
npm --prefix "$ROOT" install --no-audit --no-fund
python3 -m venv "$ROOT/.venv"
"$ROOT/.venv/bin/pip" install -r "$ROOT/requirements.txt"
echo 'Instalação local finalizada. Execute scripts/diagnostico.py; revisões de vídeo não são automáticas.'
