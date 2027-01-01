# Tekhyat — Full Controller Edition (100% Gamepad Support)

[![Original Repo](https://img.shields.io/badge/Upstream-esslm%2FTekhyat%20v2-e9b44c?style=for-the-badge)](https://github.com/esslm/Tekhyat/releases/tag/v2)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

Enhanced edition of **Tekhyat N11 (تخياط N11)** based on [`esslm/Tekhyat` v2](https://github.com/esslm/Tekhyat/releases/tag/v2), upgraded with **100% native Controller / Gamepad support** across driving, menus, 3D city map, photo mode, settings, and desktop launch.

---

## Direct Download (Windows & Linux — Just as Easy on Both)

### Windows (Download & Double-Click)
* **Portable `.exe`:** [`TEKHYAT-N11-Controller-v2.1.exe`](https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/TEKHYAT-N11-Controller-v2.1.exe) — download and double-click to play immediately.

### Linux — Option 1: One-Line Auto-Installer (Recommended for All Distros)
Installs automatically (no `sudo`, works on Ubuntu, Mint, Debian, Fedora, Arch, Manjaro, SteamOS, openSUSE, NixOS, etc.) and creates your **Desktop shortcut** & **Applications menu icon**:
```bash
curl -fsSL https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/install-linux.sh | bash
```
*(No `curl`? Use `wget -qO- https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/install-linux.sh | bash`)*

### Linux — Option 2: Direct Graphical File Downloads (No Terminal Setup)
* **Ubuntu / Debian / Linux Mint / Pop!_OS (`.deb`):** [`TEKHYAT-N11-Controller-v2.1-Linux-amd64.deb`](https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/TEKHYAT-N11-Controller-v2.1-Linux-amd64.deb) — download & double-click to install cleanly via Software Center.
* **Fedora / RHEL / openSUSE (`.rpm`):** [`TEKHYAT-N11-Controller-v2.1-Linux-x86_64.rpm`](https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/TEKHYAT-N11-Controller-v2.1-Linux-x86_64.rpm) — download & double-click to install cleanly via Software / Discover.
* **Any Other Distro — Portable Single File (`.AppImage`):** [`TEKHYAT-N11-Controller-v2.1-Linux-x86_64.AppImage`](https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/TEKHYAT-N11-Controller-v2.1-Linux-x86_64.AppImage) — download, enable *Allow executing file as program* once, and double-click to play (sandbox flag handled automatically).
* **Portable Archive (`.tar.gz`):** [`TEKHYAT-N11-Controller-v2.1-Linux-x64.tar.gz`](https://github.com/wld-x/Tekhyat-Controller/releases/latest/download/TEKHYAT-N11-Controller-v2.1-Linux-x64.tar.gz) — extract & run `./play-linux.sh`.

* **[All Releases](https://github.com/wld-x/Tekhyat-Controller/releases)** *(First-launch offline activation code on Windows/Linux Electron: `ESSS0122`)*

---

## What's New in v2.1 — Content & 100% Controller Upgrades

* **New Car — Hyundai Accent MC (2006–2010, 1.6 CVVT):** Added the playable Hyundai Accent MC sedan (`accent-mc`) in the Showroom with 5 paint colors, sourced from open-source contributor [`redwanebenichou-ux/Tekhyat`](https://github.com/redwanebenichou-ux/Tekhyat).
* **Controller Fullscreen Chord:** Press **View/Share + Menu/Start** together to toggle fullscreen anytime without reaching for the keyboard.
* **High-Speed Steering Stability & Trigger Curve:** Smooth progressive trigger curve (`^1.18`), speed-sensitive high-speed steering damping above `120 km/h`, and disconnect input-reset safeguards so horn/look-back never stay stuck.
* **Plug & Play Hardware Support:** Auto-detects **Xbox**, **PlayStation (DualShock / DualSense)**, and **Generic USB / DirectInput** controllers across any slot (including POV hat and axis-mapped DirectInput sticks).
* **Full UI & Menu Navigation:** Navigate every screen with D-Pad or Left Stick (`A/✕` select, `B/○` back/resume) — Opening disclaimer, Showroom/Garage (`LB/RB` switch cars, Right Stick orbits camera, `LT/RT` zooms), Shop, Wilaya/Plates/Charms (`58 wilayas`), Klaxon recorder, Settings, Pause (including Volume slider), Crash summary, Replay, Photo Mode, Sky time picker, and 3D City Map.
* **Dynamic Button Icons:** On-screen hints, Naftal station services, street vendors, wedding convoy prompts, and the Controls guide automatically switch between **Xbox (`A/B/X/Y`)**, **PlayStation (`✕/○/□/△`)**, and **Generic (`1/2/3/4`)** glyphs when using a controller.
* **Presets & 17-Action Custom Remapper:** Choose between **Standard (`RT/LT`)** and **Classic (`A/X` / `✕/□`)** presets in **Réglages**, adjust **Deadzone (`6%–20%`)**, **Steering Sensitivity**, **D-Pad Steering**, and **Rumble strength**, or open **Configurer & Tester** to rebind any button/axis with live stick & trigger diagnostics.
* **Dual-Rumble Haptics:** Tactile vibration feedback for crashes, scrapes, potholes/speed bumps, ABS/tire slip, near misses, cones/barriers, and high-throttle shifts.
* **Quick Desktop Launcher:** Includes `Play Tekhyat.vbs` and `launch-tekhyat.mjs` for one-click standalone window launch on Windows (uses Electron if installed, or automatically runs a local server in a clean browser app window).

---

## Default Controller Layout (Standard Preset)

| Input | Driving | Showroom / Menus |
| :--- | :--- | :--- |
| **Left Stick** (or **D-Pad ←/→**) | Steer | Navigate UI / Pan 3D Map |
| **Right Stick** | Look Around (pull down = Rear) | Orbit Camera / Scroll Lists |
| **RT / R2** | Accelerate | Zoom In (Showroom / Map / Photo) |
| **LT / L2** | Brake | Zoom Out (Showroom / Map / Photo) |
| **A / ✕** | Handbrake | Confirm / Select |
| **B / ○** | Horn (Klaxon) | Back / Close / Resume |
| **X / □** | Custom Klaxon (`K`) | Replay (Crash) |
| **Y / △** | Switch Camera | Drive (Showroom) / Card (Crash) |
| **RB / R1** | Headlight Flash (Signal) | Next Car (Showroom) |
| **LB / L1** | Hazards / Merci | Previous Car (Showroom) |
| **RS / R3** | Hold to Look Back | — |
| **D-Pad ↑ / ↓** | Radio / Mute *(Wash / Coffee at Naftal)* | Navigate Up / Down |
| **View / Share** | Open / Close 3D City Map | — |
| **View + Menu** | Toggle Fullscreen | Toggle Fullscreen |
| **Menu / Start** | Pause / Resume | Open Settings (Showroom) |

---

## Play & Run Locally

### Quick Browser / Standalone Launch
Run directly via Node (or double-click `Play Tekhyat.vbs` on Windows / run `./play-linux.sh` on Linux):
```bash
node launch-tekhyat.mjs
```
On Linux, `./play-linux.sh` also works without Electron (falls back to Node.js or Python 3). Or serve `game/` with any static HTTP server:
```bash
python -m http.server -d game 8080
```

### Building / Running with Electron

| Path / File | Role |
| :--- | :--- |
| `main.cjs` | Electron main process — app window, lifecycle hooks, and IPC wiring |
| `preload.cjs` | Preload bridge between Electron and renderer |
| `game/` | Core game files, assets, and `assets/gamepad.js` + `assets/gamepad.css` |
| `shell/` | Desktop activation (`gate.html`, code `ESSS0122`) and error views with controller navigation |
| `launch-tekhyat.mjs` / `Play Tekhyat.vbs` | Standalone one-click launcher |

```bash
npm install
npx electron .
```
To rebuild the standalone Windows `.exe` (`dist/TEKHYAT-N11-Controller-v2.1.exe`):
```bash
npm run build
```
*(Activation code when prompted in Electron: `ESSS0122`)*

---

## Credits & Attribution

* **Upstream Repository & Maintainer:** [esslm/Tekhyat](https://github.com/esslm/Tekhyat)
* **Official Game Developer:** Full credit goes to the official developer behind [Tekhyat](https://tekhyat.pages.dev/) / [Takhyat By Esslam](https://takhyat.pages.dev/) for the original game and experience.
* **Hyundai Accent MC 3D Model:** [Hyundai Accent (TaGAZ) 2004](https://sketchfab.com/3d-models/b00b5faebc314e54aef423e46230e963) by `panderlaike_design` ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), integrated via [redwanebenichou-ux/Tekhyat](https://github.com/redwanebenichou-ux/Tekhyat).
* **100% Controller Edition:** Added full Gamepad engine, UI spatial navigation, custom remapping, haptics, and standalone launcher.
