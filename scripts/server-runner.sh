#!/usr/bin/env bash
set -euo pipefail

# Serve the GitHub Pages site from any working directory.
ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/docs"
HOST="${PHD_HOST:-${HOST:-127.0.0.1}}"
PORT="${PHD_PORT:-${PORT:-8000}}"

if ! command -v python3 >/dev/null 2>&1; then
    echo "Error: Python 3 is required." >&2
    exit 1
fi
if [[ ! -f "$SITE_DIR/index.html" ]]; then
    echo "Error: Website entry point not found: $SITE_DIR/index.html" >&2
    exit 1
fi
if [[ ! "$PORT" =~ ^[0-9]{1,5}$ ]] || (( 10#$PORT < 1 || 10#$PORT > 65535 )); then
    echo "Error: Port must be between 1 and 65535." >&2
    exit 1
fi
PORT="$((10#$PORT))"
printf 'Serving PhD portfolio at http://%s:%s/\n' "$HOST" "$PORT"
# Run in the foreground so the parent runner can supervise and stop the process.
exec python3 -m http.server "$PORT" --bind "$HOST" --directory "$SITE_DIR"
