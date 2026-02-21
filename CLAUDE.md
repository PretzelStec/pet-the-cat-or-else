# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start Vite dev server + Electron (hot reload)
pnpm build      # tsc type-check + Vite build + electron-builder package
pnpm lint       # ESLint (zero warnings allowed)
pnpm preview    # Preview Vite renderer build without Electron
```

Package manager is **pnpm**. There are no tests configured.

## Architecture

This is an **Electron + React + TypeScript** app scaffolded with `vite-plugin-electron`.

Two distinct processes:

- **Main process** (`electron/main.ts`): Node.js/Electron entry point. Creates `BrowserWindow`, sets `APP_ROOT`/`VITE_PUBLIC` env vars, and loads either the Vite dev server URL (dev) or `dist/index.html` (prod).
- **Renderer process** (`src/`): Standard React app. Runs in a browser context inside Electron. Entry is `src/main.tsx` → `src/App.tsx`.
- **Preload script** (`electron/preload.ts`): Runs with Node.js access but in the renderer context. Exposes a safe `window.ipcRenderer` API (on/off/send/invoke) to the renderer via `contextBridge`.

### IPC pattern

Renderer → Main communication goes through `window.ipcRenderer` (exposed by preload). Main → Renderer uses `win.webContents.send(channel, data)`.

### Build outputs

- `dist/` — compiled renderer (Vite)
- `dist-electron/` — compiled main process (`main.js`) and preload (`preload.mjs`)
- `release/<version>/` — electron-builder packaged app (`.AppImage` on Linux, `.dmg` on Mac, NSIS installer on Windows)

### TypeScript

`tsconfig.json` covers both `src/` and `electron/` with strict mode, `noUnusedLocals`, and `noUnusedParameters` enabled. `tsconfig.node.json` covers Vite config files.
