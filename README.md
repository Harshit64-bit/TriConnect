# TriConnect Theme Prototype (v1.1)

Windows 10/11 desktop prototype built with Electron.

## Run
Install Node.js 20 LTS or newer, then open PowerShell in this folder:

```powershell
npm install
npm start
```

## Build Windows installer
Run on Windows:

```powershell
npm run dist
```

Installer output is in `dist/`.

## Theme control
Open the gear icon at the bottom-left. One draggable, three-position slider selects:
- Left: Dark
- Centre: System default
- Right: Light

The selected theme is saved locally. System default follows the Windows/application color preference when supported.

## Services
Instagram, WhatsApp Web and Telegram Web run in separate persistent Electron webview partitions. Sign in directly on each official service. Their compatibility and embedded-browser policies can change independently of TriConnect.
\nThe selected theme is also highlighted in the Dark / System / Light labels below the slider. Labels can be clicked as well as dragging the slider.\n\nTheme selector appearance updated to a phone-style pill toggle with a single sliding circular thumb and three snap positions (Dark / System / Light).\n