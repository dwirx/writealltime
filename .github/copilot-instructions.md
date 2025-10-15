# Obsidian Plugin Development Guide

This is an Obsidian community plugin built with TypeScript and esbuild.

## Architecture & Entry Point

- **`main.ts`** is the plugin entry point that compiles to `main.js` (loaded by Obsidian)
- Keep `main.ts` minimal: only plugin lifecycle (`onload`, `onunload`) and command registration
- Split logic into separate modules under `src/` (e.g., `src/settings.ts`, `src/commands/`, `src/utils/`)
- The plugin follows a monolithic bundle pattern - all dependencies bundle into `main.js` via esbuild

## Build System & Workflow

**Required artifacts at plugin root:** `main.js`, `manifest.json`, `styles.css` (optional)

```bash
npm install              # Install dependencies
npm run dev             # Watch mode with inline sourcemaps
npm run build           # Production build (minified, no sourcemaps)
```

**Build configuration:**
- `esbuild.config.mjs` bundles `main.ts` → `main.js`
- External packages: `obsidian`, `electron`, CodeMirror modules, Node builtins
- Target: ES2018, CommonJS format
- Never commit `main.js`, `node_modules/`, or build artifacts

## Testing Locally

Copy `main.js`, `manifest.json`, `styles.css` to:
```
<Vault>/.obsidian/plugins/<plugin-id>/
```
Then reload Obsidian and enable the plugin in Settings → Community plugins.

## Versioning & Releases

Use `npm version patch|minor|major` to bump versions automatically:
- Updates `version` in both `manifest.json` and `package.json`
- Adds entry to `versions.json` mapping plugin version → `minAppVersion`
- Script `version-bump.mjs` handles the synchronization

**Manual release steps:**
1. Update `minAppVersion` in `manifest.json` if using new Obsidian APIs
2. Run `npm version [patch|minor|major]`
3. Create GitHub release with tag matching `manifest.json` version (no `v` prefix)
4. Attach `manifest.json`, `main.js`, `styles.css` as release assets

## TypeScript Conventions

- Strict typing enabled (`tsconfig.json`): avoid `any`, prefer explicit types
- `async/await` over promise chains; handle errors gracefully
- Early returns over deep nesting
- Keep files focused, split when > 200-300 lines
- Descriptive names: functions as verbs, variables as meaningful nouns

## Obsidian Plugin Patterns

**Command registration:**
```typescript
this.addCommand({
  id: 'stable-command-id',  // Never change after release
  name: 'User-facing name',
  callback: () => this.handleCommand()
});
```

**Settings persistence:**
```typescript
async onload() {
  this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
}

async saveSettings() {
  await this.saveData(this.settings);
}
```

**Lifecycle cleanup:**
```typescript
this.registerEvent(this.app.workspace.on('file-open', handler));
this.registerDomEvent(window, 'resize', handler);
this.registerInterval(window.setInterval(fn, 1000));
```

## Security & Privacy Requirements

- **Default to offline**: only network calls for explicit, documented features
- **No hidden telemetry**: any analytics requires opt-in + documentation
- **Never execute remote code** or auto-update outside official releases
- **Vault isolation**: only access files within the vault
- Use `this.register*` helpers to ensure proper cleanup on unload

## Mobile Compatibility

- Avoid Node.js/Electron APIs unless `isDesktopOnly: true` in `manifest.json`
- Test memory constraints and touch interactions on iOS/Android
- Status bar items don't work on mobile

## Linting

```bash
npm install -g eslint    # One-time global install
eslint main.ts          # Lint entry point
eslint ./src/           # Lint all source files
```

## Key Files

- `manifest.json` - Plugin metadata (id, version, minAppVersion, isDesktopOnly)
- `versions.json` - Version compatibility map for backward support
- `esbuild.config.mjs` - Build configuration (externals, minification, watch mode)
- `tsconfig.json` - TypeScript strict mode, ES6 target, DOM libs
