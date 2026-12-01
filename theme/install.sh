#!/usr/bin/env bash
# Instaluje motyw „Jaskinia” na Jenkinsie.
# Użycie:
#   JENKINS_USER=admin JENKINS_TOKEN=... ./install.sh [ssh_host] [jenkins_url]
# Opcjonalnie ALFRED_IMG_URL=... — obrazek pobierany wprost na serwer
# (NIE trafia do repozytorium; bez niego używany jest alfred.svg).
set -euo pipefail
HOST=${1:-192.168.8.50}
URL=${2:-http://192.168.8.50:8081}
DIR=$(cd "$(dirname "$0")" && pwd)
: "${JENKINS_USER:?ustaw JENKINS_USER}" "${JENKINS_TOKEN:?ustaw JENKINS_TOKEN (token API albo hasło)}"

echo "→ Kopiuję pliki motywu na $HOST"
tar -C "$DIR" -cf - batcave | ssh "$HOST" "rm -rf /tmp/batcave && tar -C /tmp -xf - && \
  sudo install -d -o jenkins -g jenkins /var/lib/jenkins/userContent/batcave && \
  sudo install -o jenkins -g jenkins -m644 /tmp/batcave/* /var/lib/jenkins/userContent/batcave/ && rm -rf /tmp/batcave"

if [ -n "${ALFRED_IMG_URL:-}" ]; then
  echo "→ Pobieram portret Alfreda na serwer"
  ssh "$HOST" "curl -sfL '$ALFRED_IMG_URL' -o /tmp/alfred.jpg && file /tmp/alfred.jpg | grep -q 'JPEG image' && \
    sudo install -o jenkins -g jenkins -m644 /tmp/alfred.jpg /var/lib/jenkins/userContent/batcave/alfred.jpg; rm -f /tmp/alfred.jpg"
fi

echo "→ Ustawiam Simple Theme"
JAR=$(mktemp); trap 'rm -f "$JAR"' EXIT
CRUMB=$(curl -sf -c "$JAR" -u "$JENKINS_USER:$JENKINS_TOKEN" "$URL/crumbIssuer/api/json" \
  | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['crumbRequestField']+':'+d['crumb'])")
curl -sf -b "$JAR" -u "$JENKINS_USER:$JENKINS_TOKEN" -H "$CRUMB" \
  --data-urlencode "script@$DIR/configure-theme.groovy" "$URL/scriptText"
