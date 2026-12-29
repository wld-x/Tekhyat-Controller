const fs = require('node:fs');
const path = require('node:path');

/**
 * electron-builder afterPack hook:
 * Wrap Linux `tekhyat-n11` binary so double-clicking AppImage / .tar.gz / .desktop
 * entries always passes `--no-sandbox` (avoiding Ubuntu 24.04+ / container / FUSE
 * Chrome SUID sandbox errors without needing CLI flags).
 */
module.exports = async function afterPack(context) {
  if (context.electronPlatformName !== 'linux') return;

  const execName = context.packager.executableName || 'tekhyat-n11';
  const binPath = path.join(context.appOutDir, execName);
  const realBinPath = path.join(context.appOutDir, `${execName}.bin`);

  if (!fs.existsSync(binPath)) {
    throw new Error(`afterPack: expected Linux binary not found at ${binPath}`);
  }

  // Idempotent in case electron-builder reuses appOutDir across multiple Linux targets
  if (!fs.existsSync(realBinPath)) {
    fs.renameSync(binPath, realBinPath);
    fs.chmodSync(realBinPath, 0o755);
  }

  const wrapper = [
    '#!/usr/bin/env sh',
    'SELF="$0"',
    'case "$SELF" in',
    '  */*) ;;',
    '  *) SELF="$(command -v -- "$SELF" 2>/dev/null || printf \'%s\' "$SELF")" ;;',
    'esac',
    'if command -v readlink >/dev/null 2>&1; then',
    '  RESOLVED="$(readlink -f -- "$SELF" 2>/dev/null)" && [ -n "$RESOLVED" ] && SELF="$RESOLVED"',
    'fi',
    'HERE="$(CDPATH= cd -- "$(dirname -- "$SELF")" && pwd)"',
    'has_no_sandbox=0',
    'for arg in "$@"; do',
    '  if [ "$arg" = "--no-sandbox" ]; then',
    '    has_no_sandbox=1',
    '    break',
    '  fi',
    'done',
    'if [ "$has_no_sandbox" -eq 1 ]; then',
    `  exec "$HERE/${execName}.bin" "$@"`,
    'else',
    `  exec "$HERE/${execName}.bin" --no-sandbox "$@"`,
    'fi',
    '',
  ].join('\n');

  fs.writeFileSync(binPath, wrapper, { encoding: 'utf8', mode: 0o755 });
  fs.chmodSync(binPath, 0o755);
  console.log(`Wrapped Linux binary ${execName} -> ${execName}.bin`);
};
