# 🚀 Quick Start Guide

## Langkah Cepat untuk Memulai Development

### 1️⃣ Setup Awal (5 menit)

```bash
# Clone atau navigate ke project
cd writealltime

# Install dependencies
npm install

# Start development mode
npm run dev
```

### 2️⃣ Copy ke Vault Obsidian

**Windows:**
```powershell
# Buat folder plugin jika belum ada
mkdir "C:\path\to\vault\.obsidian\plugins\write-all-time"

# Copy files yang diperlukan
copy main.js "C:\path\to\vault\.obsidian\plugins\write-all-time\"
copy manifest.json "C:\path\to\vault\.obsidian\plugins\write-all-time\"
copy styles.css "C:\path\to\vault\.obsidian\plugins\write-all-time\"
```

**Mac/Linux:**
```bash
# Buat folder plugin
mkdir -p ~/path/to/vault/.obsidian/plugins/write-all-time

# Copy files
cp main.js ~/path/to/vault/.obsidian/plugins/write-all-time/
cp manifest.json ~/path/to/vault/.obsidian/plugins/write-all-time/
cp styles.css ~/path/to/vault/.obsidian/plugins/write-all-time/
```

### 3️⃣ Aktifkan Plugin

1. Buka Obsidian
2. Settings → Community Plugins
3. Reload plugins (jika perlu)
4. Aktifkan "Write All Time"
5. Konfigurasi di Settings → Write All Time

---

## 🎯 Testing Fitur-Fitur

### Test 1: Write Streak Tracker 🔥

1. Tulis note baru dengan 200+ kata
2. Lihat status bar → should show streak
3. Command Palette → "Show Writing Streak"
4. Verifikasi badge muncul

### Test 2: Morning Writing Prompt ⏰

1. Settings → Set prompt time ke 1 menit dari sekarang
2. Tunggu...
3. Note baru otomatis dibuat di folder "Morning Writes"
4. Atau gunakan command "Create Morning Writing Prompt"

### Test 3: Daily Word Goal 🎯

1. Settings → Set target 100 kata (untuk testing)
2. Tulis note dengan 50 kata
3. Lihat progress bar di status bar → 50%
4. Tulis 50 kata lagi
5. Notifikasi achievement muncul! 🎉

### Test 4: Quote to Write 💬

1. Command Palette → "Show Writing Quote"
2. Modal muncul dengan quote
3. Click "Tulis Refleksi Saya"
4. Note refleksi otomatis dibuat

### Test 5: Writing Garden 🌳

1. Tulis 200+ kata (plant seed)
2. Notifikasi "Kamu menanam benih baru!"
3. Command → "Show Writing Garden"
4. Lihat taman ASCII dengan tanaman 🌱

---

## 🔧 Development Workflow

### Saat Edit Code:

```bash
# npm run dev sudah running (watch mode)

# 1. Edit file (misalnya src/features/streakTracker.ts)
# 2. File otomatis rebuild
# 3. Copy main.js ke vault
# 4. Reload Obsidian (Ctrl/Cmd + R)
# 5. Test perubahan
```

### Quick Copy Script:

Buat file `copy-to-vault.sh`:

```bash
#!/bin/bash
VAULT_PATH="~/Documents/MyVault"
PLUGIN_PATH="$VAULT_PATH/.obsidian/plugins/write-all-time"

cp main.js "$PLUGIN_PATH/"
cp manifest.json "$PLUGIN_PATH/"
cp styles.css "$PLUGIN_PATH/"

echo "✅ Files copied! Reload Obsidian now."
```

Make executable: `chmod +x copy-to-vault.sh`

Run: `./copy-to-vault.sh`

---

## 🐛 Debugging Tips

### 1. Enable Developer Console

- Windows/Linux: `Ctrl + Shift + I`
- Mac: `Cmd + Option + I`

### 2. Check for Errors

```javascript
// In browser console:
console.log("Plugin loaded?", app.plugins.plugins['write-all-time']);
```

### 3. Inspect Plugin Data

```javascript
// Get plugin instance
const plugin = app.plugins.plugins['write-all-time'];

// Check settings
console.log(plugin.settings);

// Check data
console.log(plugin.data);
```

### 4. Manual Data Reset

Delete file:
```
.obsidian/plugins/write-all-time/data.json
```

### 5. Common Issues

**Issue**: Plugin tidak muncul
- **Fix**: Pastikan folder name = manifest.json id = "write-all-time"

**Issue**: Changes tidak terlihat
- **Fix**: Reload Obsidian (Ctrl/Cmd + R)

**Issue**: TypeScript errors
- **Fix**: `npm install` untuk install dependencies

**Issue**: Build gagal
- **Fix**: Check console untuk error messages

---

## 📝 Quick Reference

### File Locations

| File | Purpose |
|------|---------|
| `main.ts` | Plugin entry point |
| `src/features/*.ts` | Feature modules |
| `src/types/*.ts` | Type definitions |
| `src/utils/*.ts` | Helper functions |
| `styles.css` | UI styling |
| `manifest.json` | Plugin metadata |

### Key Functions

```typescript
// Save settings
await this.plugin.saveSettings();

// Save plugin data
await this.plugin.savePluginData();

// Update status bar
this.plugin.updateStatusBar();

// Show notification
new Notice('Message here', 5000);
```

### Settings Structure

```typescript
interface WriteAllTimeSettings {
  streakEnabled: boolean;
  streakMinWords: number;
  morningPromptTime: string;
  dailyWordTarget: number;
  // ... more settings
}
```

### Data Structure

```typescript
interface PluginData {
  streak: StreakData;
  garden: GardenData;
  quote: QuoteData;
  todayWordCount: number;
  lastResetDate: string;
}
```

---

## 🎨 Customization Quick Wins

### 1. Add New Quote

Edit `src/constants/quotes.ts`:

```typescript
export const WRITING_QUOTES = [
  // ... existing quotes
  {
    text: "Your new inspirational quote here",
    author: "Author Name"
  }
];
```

### 2. Change Default Settings

Edit `src/types/settings.ts`:

```typescript
export const DEFAULT_SETTINGS: WriteAllTimeSettings = {
  streakMinWords: 300,  // Change from 200
  dailyWordTarget: 1000, // Change from 500
  // ...
};
```

### 3. Add New Badge

Edit `src/features/streakTracker.ts`:

```typescript
private getBadge(streak: number): string {
  if (streak >= 200) return "🌟 Super Star!"; // New!
  if (streak >= 100) return "🏆 Centurion Writer!";
  // ...
}
```

### 4. Change Colors

Edit `styles.css`:

```css
.word-goal-progress-fill {
  background-color: #ff0000; /* Change color */
}
```

---

## ✅ Checklist Sebelum Release

- [ ] All features tested
- [ ] No console errors
- [ ] Data persists correctly
- [ ] Settings work properly
- [ ] UI displays correctly
- [ ] Commands registered
- [ ] Documentation updated
- [ ] Version bumped in manifest.json
- [ ] Build production: `npm run build`
- [ ] Test in clean vault

---

## 🆘 Need Help?

1. Check `DEVELOPMENT.md` for detailed guides
2. See `ARCHITECTURE.md` for system overview
3. Read `README.md` for user features
4. Check console for error messages
5. Review existing feature code for patterns

---

## 🎉 You're Ready!

Dengan setup ini, Anda siap untuk:
- ✅ Develop new features
- ✅ Fix bugs
- ✅ Customize behavior
- ✅ Test thoroughly
- ✅ Release updates

**Happy Coding! 🚀**

```
     ✍️
    /|\
     |
    / \
 Mulai Menulis!
```
