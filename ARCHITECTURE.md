# 🗺️ Plugin Architecture Map

## 📊 Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                    WriteAllTimePlugin                        │
│                      (main.ts)                               │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  Settings   │  │  Plugin     │  │  Status     │        │
│  │  Manager    │  │  Data       │  │  Bar UI     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└────────────────────────┬────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
         ▼               ▼               ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Feature   │  │   Feature   │  │   Feature   │
│   Modules   │  │   Modules   │  │   Modules   │
└─────────────┘  └─────────────┘  └─────────────┘
         │               │               │
    ┌────┴────┐     ┌───┴───┐      ┌───┴────┐
    ▼         ▼     ▼       ▼      ▼        ▼
┌─────┐   ┌─────┐ ┌────┐ ┌────┐ ┌────┐  ┌────┐
│Streak│   │Morning│Word│ │Quote│ │Garden│ │Utils│
│Track │   │Prompt││Goal│ │Write│ │      │ │     │
└─────┘   └─────┘ └────┘ └────┘ └────┘  └────┘
```

## 🔄 Data Flow Diagram

```
┌──────────────┐
│  User Types  │
│   in Editor  │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Editor Change   │
│     Event        │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐      ┌──────────────┐
│  Word Counter    │─────▶│  Calculate   │
│   Utility        │      │  Difference  │
└──────────────────┘      └──────┬───────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │  Update All Features   │
                    └────────┬───────────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
         ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Streak    │    │  Word Goal  │    │   Garden    │
│  Tracker    │    │   Counter   │    │  Watering   │
└─────┬───────┘    └─────┬───────┘    └─────┬───────┘
      │                  │                   │
      └──────────────────┼───────────────────┘
                         │
                         ▼
                 ┌───────────────┐
                 │  Save Data    │
                 └───────┬───────┘
                         │
                         ▼
                 ┌───────────────┐
                 │  Update UI    │
                 │  Status Bar   │
                 └───────────────┘
```

## 🎯 Feature Interaction Map

```
                    ┌─────────────────┐
                    │   User Action   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │ Write Text   │ │ Open Vault   │ │ Time Trigger │
    └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
           │                │                │
           ▼                ▼                ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │ Streak       │ │ Quote Modal  │ │ Morning      │
    │ + Goal       │ │ + Reflection │ │ Prompt       │
    │ + Garden     │ └──────────────┘ └──────────────┘
    └──────────────┘
```

## 📁 File Structure Tree

```
writealltime/
│
├── 📄 main.ts                    # Entry point (300+ lines)
├── 📄 manifest.json              # Plugin metadata
├── 📄 package.json               # Dependencies
├── 📄 styles.css                 # UI styles
├── 📄 tsconfig.json              # TypeScript config
├── 📄 esbuild.config.mjs         # Build config
│
├── 📁 src/
│   │
│   ├── 📁 features/              # Feature modules
│   │   ├── 📄 streakTracker.ts     (250 lines)
│   │   ├── 📄 morningPrompt.ts     (150 lines)
│   │   ├── 📄 dailyWordGoal.ts     (200 lines)
│   │   ├── 📄 quoteToWrite.ts      (190 lines)
│   │   └── 📄 writingGarden.ts     (210 lines)
│   │
│   ├── 📁 types/                 # Type definitions
│   │   ├── 📄 settings.ts          (60 lines)
│   │   └── 📄 data.ts              (80 lines)
│   │
│   ├── 📁 utils/                 # Utilities
│   │   ├── 📄 dateUtils.ts         (50 lines)
│   │   └── 📄 wordCounter.ts       (40 lines)
│   │
│   ├── 📁 constants/             # Static data
│   │   └── 📄 quotes.ts            (90 lines)
│   │
│   └── 📁 settings/              # Settings UI
│       └── 📄 settingsTab.ts       (350 lines)
│
├── 📄 README.md                  # User docs
├── 📄 DEVELOPMENT.md             # Developer guide
└── 📄 PROJECT-SUMMARY.md         # This summary
```

## 🎭 Feature Dependencies

```
┌─────────────────────────────────────────────┐
│            Core Dependencies                 │
├─────────────────────────────────────────────┤
│  • Obsidian API (App, Plugin, Notice, etc) │
│  • TypeScript                               │
│  • esbuild                                  │
└─────────────────────────────────────────────┘
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
┌──────────────────┐    ┌──────────────────┐
│  Plugin Data     │    │  Plugin Settings │
│  (src/types/     │    │  (src/types/     │
│   data.ts)       │    │   settings.ts)   │
└────────┬─────────┘    └────────┬─────────┘
         │                       │
         └───────────┬───────────┘
                     ▼
         ┌───────────────────────┐
         │  Utility Functions    │
         │  (src/utils/)         │
         └───────────┬───────────┘
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
┌──────────────────┐    ┌──────────────────┐
│  Feature Modules │    │  UI Components   │
│  (src/features/) │    │  (settingsTab,   │
│                  │    │   modals, etc)   │
└──────────────────┘    └──────────────────┘
```

## 🔌 Plugin Lifecycle

```
1. Plugin Load
   ↓
┌──────────────────┐
│  onload()        │
│  • Load settings │
│  • Load data     │
│  • Init features │
│  • Setup UI      │
│  • Register cmds │
└────────┬─────────┘
         │
         ▼
2. Runtime
┌──────────────────┐
│  Event Handlers  │
│  • editor-change │
│  • file-modify   │
│  • time-trigger  │
└────────┬─────────┘
         │
         ▼
3. Plugin Unload
┌──────────────────┐
│  onunload()      │
│  • Stop timers   │
│  • Save data     │
│  • Cleanup UI    │
└──────────────────┘
```

## 🎨 UI Layer Architecture

```
┌───────────────────────────────────────────┐
│           Obsidian Workspace              │
│                                           │
│  ┌─────────────────────────────────────┐ │
│  │        Editor Pane                  │ │
│  │  • Writing area                     │ │
│  │  • Word count tracking              │ │
│  └─────────────────────────────────────┘ │
│                                           │
│  ┌─────────────────────────────────────┐ │
│  │        Modal Overlays               │ │
│  │  • Quote Modal                      │ │
│  │  • (Future: Heatmap, Garden View)   │ │
│  └─────────────────────────────────────┘ │
│                                           │
│  ┌─────────────────────────────────────┐ │
│  │        Status Bar                   │ │
│  │  [🔥 Streak] [📝 Progress] [🌳 Garden] │
│  └─────────────────────────────────────┘ │
└───────────────────────────────────────────┘
```

## 🔐 Data Storage Schema

```json
{
  "settings": {
    "streakEnabled": true,
    "streakMinWords": 200,
    "morningPromptTime": "07:00",
    "dailyWordTarget": 500,
    ...
  },
  "pluginData": {
    "streak": {
      "currentStreak": 7,
      "longestStreak": 14,
      "dailyRecords": [...]
    },
    "garden": {
      "plants": [...],
      "totalPlantsGrown": 25
    },
    "todayWordCount": 350,
    "lastResetDate": "2025-10-15"
  }
}
```

## 🚦 State Management

```
┌──────────────────────────────────────┐
│     Global Plugin State              │
├──────────────────────────────────────┤
│  • settings: WriteAllTimeSettings    │
│  • data: PluginData                  │
│  • feature instances (5)             │
│  • UI elements (status bar, etc)     │
└──────────────────────────────────────┘
         │
         ├─▶ Persisted to disk
         │   (.obsidian/plugins/.../data.json)
         │
         └─▶ Synced to UI
             (status bar, modals, etc)
```

## 🎯 Command Routing

```
User → Command Palette
         │
         ├─▶ "Create Morning Prompt"
         │   └─▶ morningPrompt.createPromptNow()
         │
         ├─▶ "Show Quote"
         │   └─▶ quoteToWrite.showQuoteModal()
         │
         ├─▶ "Show Streak"
         │   └─▶ streakTracker.getStreakStatus()
         │
         ├─▶ "Show Garden"
         │   └─▶ writingGarden.getGardenDisplay()
         │
         └─▶ "Show Progress"
             └─▶ dailyWordGoal.getProgress()
```

---

## 📚 Learning Path

### For New Developers:
1. Start with `README.md` - Understand features
2. Read `DEVELOPMENT.md` - Learn architecture
3. Explore `src/types/` - Understand data models
4. Study `main.ts` - See how it all connects
5. Pick a feature in `src/features/` - Dive deep

### For Contributors:
1. Read existing feature modules
2. Follow the pattern
3. Add your feature
4. Update settings tab
5. Test thoroughly
6. Document changes

---

**This map provides a bird's eye view of the entire plugin architecture! 🗺️**
