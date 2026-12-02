#!/usr/bin/env bash
# Instaluje serwer „Głos Alfreda” (Piper TTS) na serwerze jako usługę użytkownika.
# Użycie: ./install.sh [ssh_host]
set -euo pipefail
HOST=${1:-192.168.8.50}
DIR=$(cd "$(dirname "$0")" && pwd)
scp -q "$DIR/alfred_tts.py" "$DIR/glos-alfreda.service" "$HOST:/tmp/"
ssh "$HOST" 'set -e
  APP=~/apps/glos-alfreda; mkdir -p "$APP/voices" ~/.config/systemd/user
  mv /tmp/alfred_tts.py "$APP/"; mv /tmp/glos-alfreda.service ~/.config/systemd/user/
  [ -x "$APP/.venv/bin/python" ] || { python3 -m venv "$APP/.venv"; "$APP/.venv/bin/pip" install -q piper-tts; }
  B=https://huggingface.co/rhasspy/piper-voices/resolve/main/pl/pl_PL/darkman/medium
  for f in pl_PL-darkman-medium.onnx pl_PL-darkman-medium.onnx.json; do
    [ -s "$APP/voices/$f" ] || curl -sfL -o "$APP/voices/$f" "$B/$f"; done
  systemctl --user daemon-reload
  systemctl --user enable -q glos-alfreda.service
  systemctl --user restart glos-alfreda.service
  sleep 3; systemctl --user is-active glos-alfreda.service'
