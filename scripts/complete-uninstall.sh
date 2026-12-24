#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "This script will stop ChordVox, remove the installed app, and delete caches, databases, and preferences."
read -r -p "Continue with the full uninstall? [y/N]: " confirm
if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
  echo "Aborted."
  exit 0
fi

remove_target() {
  local target="$1"
  if [[ -e "$target" ]]; then
    echo "Removing $target"
    rm -rf "$target" 2>/dev/null || sudo rm -rf "$target"
  fi
}

echo "Stopping running ChordVox/Electron processes..."
pkill -f "ChordVox" 2>/dev/null || true
pkill -f "chordvox" 2>/dev/null || true
pkill -f "Electron Helper.*ChordVox" 2>/dev/null || true

echo "Removing /Applications/ChordVox.app (requires admin)..."
remove_target "/Applications/ChordVox.app"

echo "Purging Application Support data..."
remove_target "$HOME/Library/Application Support/ChordVox"
remove_target "$HOME/Library/Application Support/chordvox"
remove_target "$HOME/Library/Application Support/ChordVox-dev"
remove_target "$HOME/Library/Application Support/com.chordvox"
remove_target "$HOME/Library/Application Support/com.chordvox.ChordVox"

echo "Removing caches, logs, and saved state..."
remove_target "$HOME/Library/Caches/chordvox"
remove_target "$HOME/Library/Caches/com.chordvox.ChordVox"
remove_target "$HOME/Library/Preferences/com.chordvox.ChordVox.plist"
remove_target "$HOME/Library/Preferences/com.chordvox.helper.plist"
remove_target "$HOME/Library/Logs/ChordVox"
remove_target "$HOME/Library/Saved Application State/com.chordvox.ChordVox.savedState"

echo "Cleaning temporary files..."
shopt -s nullglob
for tmp in /tmp/chordvox*; do
  remove_target "$tmp"
done
for crash in "$HOME/Library/Application Support/CrashReporter"/ChordVox_*; do
  remove_target "$crash"
done
shopt -u nullglob

read -r -p "Remove downloaded ChordVox model caches (~/.cache/chordvox, ~/Library/Application Support/ChordVox)? [y/N]: " wipe_models
if [[ "$wipe_models" =~ ^[Yy]$ ]]; then
  remove_target "$HOME/.cache/chordvox"
  remove_target "$HOME/Library/Application Support/ChordVox/models"
fi

ENV_FILE="$PROJECT_ROOT/.env"
if [[ -f "$ENV_FILE" ]]; then
  read -r -p "Remove the local environment file at $ENV_FILE? [y/N]: " wipe_env
  if [[ "$wipe_env" =~ ^[Yy]$ ]]; then
    echo "Removing $ENV_FILE"
    rm -f "$ENV_FILE"
  fi
fi

cat <<'EOF'
macOS keeps microphone, screen recording, and accessibility approvals even after files are removed.
Reset them if you want a truly fresh start:
  tccutil reset Microphone com.chordvox.app
  tccutil reset Accessibility com.chordvox.app
  tccutil reset ScreenCapture com.chordvox.app

Full uninstall complete. Reboot if you removed permissions, then reinstall or run npm scripts on a clean tree.
EOF
