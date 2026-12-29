/*! © 2026 TEKHYAT N11. All rights reserved. Third-party parts belong to their authors: see Crédits. */
// Cross-platform machine identifiers (Windows Registry / Linux machine-id).
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const SYS = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32');
const run = (exe, args) => new Promise((ok) => execFile(exe, args, { windowsHide: true, timeout: 15000 }, (e, out) => ok(e ? '' : String(out))));
const reg = async (key, name) => new RegExp(`${name}\\s+REG_SZ\\s+(\\S+)`, 'i').exec(await run(path.join(SYS, 'reg.exe'), ['query', key, '/v', name, '/reg:64']))?.[1] ?? '';
const shell = async (script) => (await run(path.join(SYS, 'WindowsPowerShell\\v1.0\\powershell.exe'), ['-NoProfile', '-NonInteractive', '-Command', script])).trim();
const same = (s) => s.toLowerCase().replace(/[^0-9a-f]/g, '');
const readTrim = (p) => { try { return fs.readFileSync(p, 'utf8').trim(); } catch { return ''; } };

/** [OS machine id, hardware/host id]. Works on Windows and Linux. */
async function machineIds() {
  if (process.platform === 'linux') {
    const mid = same(readTrim('/etc/machine-id') || readTrim('/var/lib/dbus/machine-id') || os.hostname()).padEnd(32, '0').slice(0, 32);
    const uuid = same(readTrim('/sys/class/dmi/id/product_uuid') || mid).padEnd(32, '0').slice(0, 32);
    return [mid, uuid];
  }
  const win = same((await reg('HKLM\\SOFTWARE\\Microsoft\\Cryptography', 'MachineGuid')) || (await shell("(Get-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\Cryptography').MachineGuid")));
  const board = same((await reg('HKLM\\SYSTEM\\HardwareConfig', 'LastConfig')) || (await shell("(Get-ItemProperty 'HKLM:\\SYSTEM\\HardwareConfig').LastConfig")));
  if (win.length !== 32 || board.length !== 32) throw new Error(`Machine ids unreadable (${win.length}, ${board.length})`);
  return [win, board];
}
module.exports = { machineIds };
