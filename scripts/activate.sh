#!/usr/bin/env bash
# source scripts/activate.sh from the repository root
export STICKMAN_SKILL="$PWD/.agents/skills/directing-stickman-videos"
export HYPERFRAMES_SKIP_SKILLS=1
export AV_WORK_ROOT="${AV_WORK_ROOT:-/tmp/av-work}"
export PATH="$PWD/.venv/bin:$PWD/.cache/node/bin:$PATH"
mkdir -p "$AV_WORK_ROOT" reports
if [ -n "${RCLONE_CONFIG_B64:-}" ]; then
  mkdir -p "$AV_WORK_ROOT/secrets"
  export RCLONE_CONFIG="$AV_WORK_ROOT/secrets/rclone.conf"
  (umask 077; printf '%s' "$RCLONE_CONFIG_B64" | base64 --decode > "$RCLONE_CONFIG")
fi
