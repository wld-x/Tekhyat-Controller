#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 1. If packaged Linux Electron binary is alongside this script (tar.gz / deb / rpm / AppImage)
if [ -x "$DIR/tekhyat-n11" ]; then
  exec "$DIR/tekhyat-n11" --no-sandbox "$@"
fi

# 2. If running from source with local Electron installed
if [ -x "$DIR/node_modules/electron/dist/electron" ]; then
  exec "$DIR/node_modules/electron/dist/electron" --no-sandbox "$DIR" "$@"
fi

# 3. Fallback: launch standalone local static server via Node.js or Python 3
GAME_DIR="$DIR/game"
if [ ! -d "$GAME_DIR" ]; then
  echo "Game files directory not found: $GAME_DIR" >&2
  exit 1
fi

if command -v node >/dev/null 2>&1; then
  exec node -e "
    const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
    const root = path.resolve(process.argv[1]);
    const mime = {
      '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
      '.json': 'application/json', '.wasm': 'application/wasm', '.flac': 'audio/flac',
      '.woff2': 'font/woff2', '.woff': 'font/woff', '.jpg': 'image/jpeg', '.png': 'image/png',
      '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml'
    };
    const srv = http.createServer((req, res) => {
      const u = decodeURIComponent((req.url || '/').split('?')[0]);
      const target = path.normalize(path.join(root, u === '/' ? 'index.html' : u.replace(/^\/+/, '')));
      if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
      fs.readFile(target, (err, data) => {
        if (err) { res.writeHead(404); return res.end('Not found'); }
        res.writeHead(200, { 'Content-Type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream' });
        res.end(data);
      });
    });
    srv.listen(0, '127.0.0.1', () => {
      const url = 'http://127.0.0.1:' + srv.address().port;
      console.log('TEKHYAT N11 running at ' + url + ' (Ctrl+C to stop)');
      try { spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref(); } catch {}
    });
  " "$GAME_DIR"
fi

if command -v python3 >/dev/null 2>&1; then
  PORT=8080
  echo "Starting TEKHYAT N11 at http://127.0.0.1:${PORT} ..."
  (sleep 1 && command -v xdg-open >/dev/null 2>&1 && xdg-open "http://127.0.0.1:${PORT}" >/dev/null 2>&1 || true) &
  exec python3 -m http.server -d "$GAME_DIR" "$PORT"
fi

echo "Please download the AppImage / .deb / .rpm / .tar.gz release or install Node.js / Python 3." >&2
exit 1
