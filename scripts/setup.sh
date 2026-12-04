#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
test "$(uname -s)" = Linux || { echo "Execute este instalador no ambiente Linux existente."; exit 1; }
export HYPERFRAMES_SKIP_SKILLS=1
export PIP_DISABLE_PIP_VERSION_CHECK=1
mkdir -p .cache reports
if [ "$(id -u)" = 0 ]; then ADMIN=(); else ADMIN=(sudo); fi
"${ADMIN[@]}" apt-get update -qq
ASOUND=libasound2
if apt-cache show libasound2t64 >/dev/null 2>&1; then ASOUND=libasound2t64; fi
"${ADMIN[@]}" apt-get install -y --no-install-recommends ffmpeg python3 python3-venv python3-pip git curl ca-certificates xz-utils fonts-dejavu-core fonts-liberation rclone libnss3 libatk-bridge2.0-0 libxkbcommon0 libgbm1 "$ASOUND"
# Use the installed Node runtime when compatible. Otherwise verify an official Node 22 archive.
if ! node -e 'process.exit(Number(process.versions.node.split(".")[0])>=22?0:1)' 2>/dev/null; then
  case "$(uname -m)" in x86_64) ARCH=x64;; aarch64) ARCH=arm64;; *) echo "Arquitetura Node não suportada"; exit 1;; esac
  curl --fail --location https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt -o .cache/SHASUMS256.txt
  FILE=$(awk -v a="$ARCH" '$2 ~ ("linux-" a ".tar.xz$"){print $2}' .cache/SHASUMS256.txt)
  test -n "$FILE"
  curl --fail --location "https://nodejs.org/dist/latest-v22.x/$FILE" -o ".cache/$FILE"
  (cd .cache; grep "  $FILE$" SHASUMS256.txt | sha256sum --check)
  mkdir -p .cache/node
  tar -xJf ".cache/$FILE" -C .cache/node --strip-components=1
  export PATH="$PWD/.cache/node/bin:$PATH"
fi
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
node scripts/install-skills.mjs
npm ci
find .agents/skills -type f \( -name '*.sh' -o -path '*/bin/om' \) -exec chmod u+x {} +
npm ci --prefix templates/lucas-remotion
(cd templates/lucas-remotion; npx remotion browser ensure)
.venv/bin/python scripts/doctor.py
echo "Configuração técnica concluída. Os testes de produção e a revisão audiovisual seguem separados."
