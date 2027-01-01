#!/usr/bin/env bash
set -euo pipefail

# TEKHYAT N11 - Full Controller Edition
# Universal one-step Linux installer (no sudo, no FUSE requirement, creates Desktop & Menu icons)

REPO="wld-x/Tekhyat-Controller"
TAR_URL="https://github.com/${REPO}/releases/latest/download/TEKHYAT-N11-Controller-v2.1-Linux-x64.tar.gz"
ICON_URL="https://raw.githubusercontent.com/${REPO}/main/icon.png"

INSTALL_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/tekhyat-n11"
BIN_DIR="$HOME/.local/bin"
APPS_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
ICON_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/icons/hicolor/256x256/apps"
ICON_PATH="$ICON_DIR/tekhyat-n11.png"

DESKTOP_DIR=""
if command -v xdg-user-dir >/dev/null 2>&1; then
  DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || true)"
fi
if [ -z "$DESKTOP_DIR" ]; then
  DESKTOP_DIR="$HOME/Desktop"
fi
DESKTOP_SHORTCUT="$DESKTOP_DIR/Tekhyat N11.desktop"
MENU_SHORTCUT="$APPS_DIR/tekhyat-n11.desktop"

LOCAL_ARCHIVE="${TEKHYAT_LOCAL_ARCHIVE:-}"
UNINSTALL=0

while [ "$#" -gt 0 ]; do
  case "$1" in
    --uninstall)
      UNINSTALL=1
      shift
      ;;
    --local-archive)
      LOCAL_ARCHIVE="${2:-}"
      shift 2
      ;;
    *)
      shift
      ;;
  esac
done

if [ "$UNINSTALL" -eq 1 ]; then
  echo "Removing TEKHYAT N11..."
  rm -rf "$INSTALL_DIR"
  rm -f "$BIN_DIR/tekhyat-n11" "$MENU_SHORTCUT" "$DESKTOP_SHORTCUT" "$ICON_PATH"
  command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS_DIR" >/dev/null 2>&1 || true
  echo "TEKHYAT N11 removed cleanly."
  exit 0
fi

OS="$(uname -s)"
ARCH="$(uname -m)"
if [ "$OS" != "Linux" ]; then
  echo "This installer is for Linux only (detected: $OS)." >&2
  exit 1
fi
if [ "$ARCH" != "x86_64" ] && [ "$ARCH" != "amd64" ]; then
  echo "Prebuilt Linux binaries target x86_64/amd64 (detected: $ARCH)." >&2
  echo "You can still play via browser on $ARCH:" >&2
  echo "  git clone https://github.com/${REPO}.git && cd Tekhyat-Controller && ./play-linux.sh" >&2
  exit 1
fi

download_file() {
  local url="$1"
  local dest="$2"
  if command -v curl >/dev/null 2>&1; then
    curl -fL --retry 3 --progress-bar "$url" -o "$dest"
  elif command -v wget >/dev/null 2>&1; then
    wget -q --show-progress "$url" -O "$dest"
  elif command -v python3 >/dev/null 2>&1; then
    python3 -c "import urllib.request, sys; urllib.request.urlretrieve(sys.argv[1], sys.argv[2])" "$url" "$dest"
  else
    echo "Error: curl, wget, or python3 is required to download the game." >&2
    exit 1
  fi
}

echo "============================================================"
echo "  TEKHYAT N11 - Full Controller Edition (Linux Installer)"
echo "============================================================"

TMP_DIR="$(mktemp -d)"
cleanup() { rm -rf "$TMP_DIR"; }
trap cleanup EXIT

ARCHIVE_FILE="$TMP_DIR/tekhyat-linux.tar.gz"
if [ -n "$LOCAL_ARCHIVE" ] && [ -f "$LOCAL_ARCHIVE" ]; then
  echo "Using local package: $LOCAL_ARCHIVE"
  cp "$LOCAL_ARCHIVE" "$ARCHIVE_FILE"
else
  echo "Downloading TEKHYAT N11 (~166 MB)..."
  download_file "$TAR_URL" "$ARCHIVE_FILE"
fi

echo "Extracting game files..."
STAGE_DIR="$TMP_DIR/extract"
mkdir -p "$STAGE_DIR"
tar -xzf "$ARCHIVE_FILE" -C "$STAGE_DIR"

SRC_DIR=""
if [ -x "$STAGE_DIR/tekhyat-n11" ] || [ -f "$STAGE_DIR/tekhyat-n11" ]; then
  SRC_DIR="$STAGE_DIR"
else
  for candidate in "$STAGE_DIR"/*; do
    if [ -d "$candidate" ] && [ -e "$candidate/tekhyat-n11" ]; then
      SRC_DIR="$candidate"
      break
    fi
  done
fi

if [ -z "$SRC_DIR" ]; then
  echo "Error: Could not find tekhyat-n11 executable in downloaded archive." >&2
  exit 1
fi

rm -rf "$INSTALL_DIR"
mkdir -p "$INSTALL_DIR" "$BIN_DIR" "$APPS_DIR" "$ICON_DIR"
cp -a "$SRC_DIR/." "$INSTALL_DIR/"
chmod +x "$INSTALL_DIR/tekhyat-n11" || true
[ -f "$INSTALL_DIR/tekhyat-n11.bin" ] && chmod +x "$INSTALL_DIR/tekhyat-n11.bin" || true
[ -f "$INSTALL_DIR/play-linux.sh" ] && chmod +x "$INSTALL_DIR/play-linux.sh" || true

# Install desktop icon
if [ -f "$INSTALL_DIR/resources/app.asar.unpacked/icon.png" ]; then
  cp "$INSTALL_DIR/resources/app.asar.unpacked/icon.png" "$ICON_PATH"
elif ! download_file "$ICON_URL" "$ICON_PATH" 2>/dev/null; then
  rm -f "$ICON_PATH"
fi

# CLI wrapper in ~/.local/bin
cat > "$BIN_DIR/tekhyat-n11" <<EOF
#!/usr/bin/env bash
exec "$INSTALL_DIR/tekhyat-n11" --no-sandbox "\$@"
EOF
chmod +x "$BIN_DIR/tekhyat-n11"

DESKTOP_ICON="tekhyat-n11"
if [ -f "$ICON_PATH" ]; then
  DESKTOP_ICON="$ICON_PATH"
fi

create_desktop_file() {
  local target="$1"
  cat > "$target" <<EOF
[Desktop Entry]
Type=Application
Name=Tekhyat N11
GenericName=Driving Game
Comment=TEKHYAT N11 - Full Controller Edition
Exec="$INSTALL_DIR/tekhyat-n11" --no-sandbox %U
Icon=$DESKTOP_ICON
Terminal=false
Categories=Game;ArcadeGame;
StartupNotify=true
StartupWMClass=tekhyat-n11
EOF
  chmod +x "$target"
}

create_desktop_file "$MENU_SHORTCUT"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS_DIR" >/dev/null 2>&1 || true

if [ -d "$DESKTOP_DIR" ]; then
  create_desktop_file "$DESKTOP_SHORTCUT"
  if command -v gio >/dev/null 2>&1; then
    gio set "$DESKTOP_SHORTCUT" metadata::trusted true >/dev/null 2>&1 || true
  fi
fi

echo ""
echo "Installation complete!"
echo "  App menu shortcut : $MENU_SHORTCUT"
if [ -f "$DESKTOP_SHORTCUT" ]; then
  echo "  Desktop shortcut  : $DESKTOP_SHORTCUT"
fi
echo "  Terminal command  : $BIN_DIR/tekhyat-n11"
echo ""
echo "First-launch offline activation code: ESSS0122"
echo "To uninstall anytime, re-run with --uninstall"
