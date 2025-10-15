# Developer Guide - Write All Time Plugin

## 📁 Struktur Proyek

```
write-all-time/
├── src/
│   ├── features/          # Modul fitur utama
│   │   ├── streakTracker.ts
│   │   ├── morningPrompt.ts
│   │   ├── dailyWordGoal.ts
│   │   ├── quoteToWrite.ts
│   │   └── writingGarden.ts
│   ├── types/             # TypeScript type definitions
│   │   ├── settings.ts    # Settings interface
│   │   └── data.ts        # Data models
│   ├── utils/             # Utility functions
│   │   ├── dateUtils.ts   # Date manipulation
│   │   └── wordCounter.ts # Word counting logic
│   ├── constants/         # Constants & static data
│   │   └── quotes.ts      # Writing quotes collection
│   └── settings/          # Settings UI
│       └── settingsTab.ts # Settings panel implementation
├── main.ts               # Plugin entry point
├── styles.css           # Plugin styles
├── manifest.json        # Plugin metadata
└── package.json         # Dependencies

```

## 🔧 Development Workflow

### Setup

```bash
# Install dependencies
npm install

# Start development mode (watch + rebuild)
npm run dev
```

### Testing Locally

1. Symlink atau copy plugin ke vault:
```bash
# Windows
mklink /D "C:\path\to\vault\.obsidian\plugins\write-all-time" "C:\path\to\project"

# Mac/Linux
ln -s /path/to/project /path/to/vault/.obsidian/plugins/write-all-time
```

2. Reload Obsidian (Ctrl/Cmd + R)
3. Enable plugin di Settings → Community Plugins

### Build Production

```bash
npm run build
```

## 🏗️ Arsitektur

### Main Plugin Class (`main.ts`)

Plugin utama yang mengatur lifecycle:

```typescript
export default class WriteAllTimePlugin extends Plugin {
  settings: WriteAllTimeSettings;
  data: PluginData;
  
  // Feature instances
  streakTracker: StreakTracker;
  morningPrompt: MorningPrompt;
  dailyWordGoal: DailyWordGoal;
  quoteToWrite: QuoteToWrite;
  writingGarden: WritingGarden;
  
  async onload() {
    // Load data
    // Initialize features
    // Register commands
    // Setup UI
  }
  
  onunload() {
    // Cleanup
  }
}
```

### Feature Modules

Setiap fitur adalah class terpisah dengan tanggung jawab spesifik:

#### 1. StreakTracker
- Melacak streak menulis harian
- Mengelola badge achievements
- Generate heatmap data

```typescript
const tracker = new StreakTracker(data, settings);
tracker.recordWrite(wordCount, filePath);
const status = tracker.getStreakStatus();
```

#### 2. MorningPrompt
- Scheduler untuk prompt pagi
- Generate note dengan template
- Manage custom prompts

```typescript
const prompt = new MorningPrompt(app, settings);
prompt.startScheduler();
await prompt.createPromptNow();
```

#### 3. DailyWordGoal
- Track word count harian
- Progress bar UI
- Achievement notifications

```typescript
const goal = new DailyWordGoal(app, data, settings);
goal.initialize();
goal.updateWordCount(additionalWords);
```

#### 4. QuoteToWrite
- Show inspirational quotes
- Create reflection notes
- Manage quote display

```typescript
const quote = new QuoteToWrite(app, data, settings);
quote.showStartupQuote();
await quote.createReflectionNote(quote);
```

#### 5. WritingGarden
- Gamification system
- Plant growth tracking
- Decay mechanism

```typescript
const garden = new WritingGarden(data, settings);
garden.plantSeed(wordCount);
garden.waterPlants();
garden.updateGarden();
```

## 📊 Data Models

### Settings (`WriteAllTimeSettings`)

```typescript
interface WriteAllTimeSettings {
  // Streak Tracker
  streakEnabled: boolean;
  streakMinWords: number;
  
  // Morning Prompt
  morningPromptEnabled: boolean;
  morningPromptTime: string;
  customPrompts: string[];
  
  // Word Goal
  dailyWordTarget: number;
  showProgressBar: boolean;
  
  // Quote
  showQuoteOnStartup: boolean;
  
  // Garden
  gardenMinWords: number;
  gardenDecayDays: number;
}
```

### Plugin Data (`PluginData`)

```typescript
interface PluginData {
  streak: StreakData;
  garden: GardenData;
  quote: QuoteData;
  todayWordCount: number;
  lastResetDate: string;
}
```

## 🎨 UI Components

### Progress Bar

Custom progress bar di status bar:

```typescript
private createProgressBar(): void {
  const container = statusBar.createEl('div', {
    cls: 'word-goal-progress-container'
  });
  // Add progress bar and label
}
```

### Quote Modal

Modal dengan custom styling:

```typescript
class QuoteModal extends Modal {
  onOpen() {
    this.contentEl.createEl('h2', { text: '✨ Inspirasi Hari Ini' });
    // Add quote content and buttons
  }
}
```

## 🔄 Event Handling

### Editor Change

Track real-time writing:

```typescript
this.registerEvent(
  this.app.workspace.on('editor-change', (editor, view) => {
    const newWordCount = countWords(editor.getValue());
    const diff = newWordCount - oldWordCount;
    if (diff > 0) {
      this.handleWritingActivity(diff, file.path);
    }
  })
);
```

### File Modification

Save data on file save:

```typescript
this.registerEvent(
  this.app.vault.on('modify', (file) => {
    this.savePluginData();
    this.updateStatusBar();
  })
);
```

## 🧪 Adding New Features

### Step-by-Step Guide

1. **Create Feature Module**

```typescript
// src/features/newFeature.ts
export class NewFeature {
  constructor(
    private app: App,
    private data: PluginData,
    private settings: WriteAllTimeSettings
  ) {}
  
  initialize(): void {
    // Setup feature
  }
  
  cleanup(): void {
    // Cleanup resources
  }
}
```

2. **Add to Types**

```typescript
// src/types/settings.ts
export interface WriteAllTimeSettings {
  // ... existing settings
  newFeatureEnabled: boolean;
  newFeatureOption: string;
}

// src/types/data.ts
export interface PluginData {
  // ... existing data
  newFeature: NewFeatureData;
}
```

3. **Import in main.ts**

```typescript
import { NewFeature } from './src/features/newFeature';

export default class WriteAllTimePlugin extends Plugin {
  newFeature: NewFeature | null = null;
  
  private initializeFeatures(): void {
    // ... existing features
    this.newFeature = new NewFeature(this.app, this.data, this.settings);
    this.newFeature.initialize();
  }
}
```

4. **Add Settings UI**

```typescript
// src/settings/settingsTab.ts
private addNewFeatureSection(containerEl: HTMLElement): void {
  containerEl.createEl('h2', { text: '✨ New Feature' });
  
  new Setting(containerEl)
    .setName('Enable New Feature')
    .setDesc('Description of the feature')
    .addToggle(toggle => toggle
      .setValue(this.plugin.settings.newFeatureEnabled)
      .onChange(async (value) => {
        this.plugin.settings.newFeatureEnabled = value;
        await this.plugin.saveSettings();
      }));
}
```

5. **Add Commands (Optional)**

```typescript
private registerCommands(): void {
  // ... existing commands
  this.addCommand({
    id: 'trigger-new-feature',
    name: '✨ Trigger New Feature',
    callback: () => {
      this.newFeature?.doSomething();
    }
  });
}
```

## 🎯 Best Practices

### 1. Modular Design
- Setiap fitur adalah class terpisah
- Clear separation of concerns
- Easy to test dan maintain

### 2. Data Persistence
```typescript
// Always save after data changes
await this.savePluginData();
```

### 3. Error Handling
```typescript
try {
  await this.riskyOperation();
} catch (error) {
  console.error('Error in feature:', error);
  new Notice('Something went wrong!');
}
```

### 4. Performance
```typescript
// Debounce expensive operations
let timeout: NodeJS.Timeout;
this.registerEvent(
  this.app.workspace.on('editor-change', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      this.updateWordCount();
    }, 500);
  })
);
```

### 5. Cleanup
```typescript
onunload() {
  // Always cleanup resources
  this.morningPrompt?.stopScheduler();
  this.dailyWordGoal?.cleanup();
  this.statusBarItem?.remove();
}
```

## 🐛 Debugging

### Enable Console Logging

```typescript
// Add debug mode to settings
if (this.settings.debugMode) {
  console.log('Debug info:', data);
}
```

### Inspect Plugin Data

```bash
# Data location
.obsidian/plugins/write-all-time/data.json
```

### Common Issues

1. **Plugin not loading**: Check console for errors
2. **Data not persisting**: Verify `savePluginData()` is called
3. **UI not updating**: Call `updateStatusBar()` after changes

## 📦 Release Process

1. Update version in `manifest.json`
2. Run `npm version patch` (or minor/major)
3. Build production: `npm run build`
4. Create GitHub release
5. Attach `main.js`, `manifest.json`, `styles.css`

## 🔗 Useful Resources

- [Obsidian Plugin API](https://github.com/obsidianmd/obsidian-api)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Obsidian Plugin Developer Docs](https://docs.obsidian.md/Plugins/)

## 💡 Tips

- Keep `main.ts` minimal, delegate to feature modules
- Use TypeScript for type safety
- Test across different vault sizes
- Consider mobile compatibility
- Document public APIs with JSDoc

---

Happy coding! 🚀
