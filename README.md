# OpenPal MVP

OpenPal is a local Electron desktop companion with a floating avatar overlay and a compact command panel for local coding CLIs (Claude Code and OpenClaw).

## Architecture summary

- **Electron main process** hosts the transparent always-on-top overlay window, scans models, persists settings, and runs provider CLIs through `child_process.spawn`.
- **Preload bridge** exposes typed IPC APIs for models, settings, command execution, health checks, and click-through toggling.
- **React renderer** displays the floating avatar (`react-three-fiber`) and command panel, with avatar finite states managed via Zustand.
- **Model registry** scans `/assets/models/*` and validates required files (`model.glb`, `meta.json`).
- **Provider layer** keeps Claude Code and OpenClaw command syntax isolated and swappable.

## File tree

```txt
assets/models/
  fallback-mascot/
  mascot-a/
  mascot-b/
    (text placeholders; swap in real .glb/.png assets)
src/
  main/
    electron.ts
    preload.cts
    window.ts
    ipc/registerHandlers.ts
    services/
      activity/ActivitySource.ts
      modelRegistry/{scanModels.ts,types.ts}
      processRunner/{types.ts,ClaudeCodeProvider.ts,OpenClawProvider.ts,index.ts}
      settings/settingsStore.ts
  renderer/
    index.html
    main.tsx
    vite-env.d.ts
    app/
      App.tsx
      routes.tsx
      store/useAppStore.ts
      components/{AvatarCanvas.tsx,CommandPanel.tsx,OutputPanel.tsx,CharacterSwitcher.tsx,StatusBadge.tsx}
      hooks/useInactivity.ts
      lib/format.ts
      features/{avatar,commands,settings}/index.ts
      styles/index.css
  shared/
    ipc.ts
    types.ts
```


## Repository note

To keep this repository diff-friendly, sample model files are committed as **text placeholders** (`model.glb`) and no binary thumbnails are included. Replace placeholders with real assets locally.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development mode:
   ```bash
   npm run dev
   ```
3. Build production bundles:
   ```bash
   npm run build
   ```

## Usage notes

- Click avatar bubble to open/close panel.
- Choose provider (Claude Code / OpenClaw), optional repo path, prompt, then **Run**.
- Logs stream live into output panel.
- Use **Test provider** to verify CLI presence in `PATH`.

## Adding characters

1. Create a folder under `assets/models/<character-id>/`.
2. Add:
   - `model.glb`
   - `meta.json`
   - optional `thumbnail.png`
3. Restart app; model registry auto-discovers it.

### Sample `meta.json`

```json
{
  "id": "my-character",
  "displayName": "My Character",
  "defaultScale": 1,
  "defaultPosition": [0, -0.1, 0],
  "defaultRotation": [0, 0, 0],
  "idleAnimationName": "Idle",
  "thinkingAnimationName": "Think",
  "talkingAnimationName": "Talk",
  "supportedStates": ["idle", "listening", "thinking", "talking", "error", "sleeping"]
}
```

## Customizing provider command syntax

- Claude command wiring: `src/main/services/processRunner/ClaudeCodeProvider.ts`
- OpenClaw command wiring: `src/main/services/processRunner/OpenClawProvider.ts`

Adjust `buildCommand()` in each file to match your local CLI flags.

## MVP constraints covered

- ✅ Local-only execution (no cloud services)
- ✅ Transparent frameless overlay
- ✅ Character states and idle procedural animation
- ✅ Manual/mock activity source for terminal-awareness placeholder
- ✅ Model auto-scan and character switcher
- ✅ Persisted local settings

## Next steps

- Voice: add optional local STT/TTS adapters and map to avatar mouth states.
- Real window detection: replace `ActivitySource` with OS-specific active window process checks.
- Richer animation: map state machine to GLTF animation clips via `AnimationMixer`.
- Packaging: add `electron-builder` configs for macOS/Windows/Linux distribution.
