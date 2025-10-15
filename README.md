# ✍️ Write All Time - Obsidian Plugin

Plugin Obsidian yang dirancang untuk membantu Anda membangun kebiasaan menulis konsisten setiap hari dengan gamifikasi, tracking, dan motivasi.

## 🌟 Fitur Utama

### 🔥 1. Write Streak Tracker
Lacak kebiasaan menulis harianmu dan jangan putuskan rantai!

- **Pelacakan Streak Otomatis**: Mencatat setiap hari Anda menulis minimal jumlah kata yang ditentukan
- **Heatmap Aktivitas**: Visualisasi seperti GitHub contribution graph
- **Badge & Achievements**: 
  - ✨ Getting Started (3 hari)
  - 🔥 Week Streak (7 hari)
  - 🌟 Two Week Champion (14 hari)
  - ⭐ Month Warrior (30 hari)
  - 💎 Diamond Streak (50 hari)
  - 🏆 Centurion Writer (100 hari)
- **Status Bar Display**: Lihat streak kamu langsung di status bar

### ⏰ 2. Morning Writing Prompt
Mulai hari dengan menulis tanpa bingung topik!

- **Prompt Otomatis**: Membuat note baru setiap pagi dengan pertanyaan inspiratif
- **Waktu Kustomisasi**: Atur kapan prompt muncul (default 07:00)
- **Pertanyaan Acak**: Dari koleksi pertanyaan yang bisa disesuaikan
- **Template Otomatis**: Note sudah terstruktur dan siap diisi

Contoh pertanyaan:
- "Apa yang membuatmu bersemangat hari ini?"
- "Tuliskan 3 hal yang ingin kamu capai minggu ini"
- "Ceritakan sesuatu kecil yang kamu syukuri"

### 🎯 3. Daily Word Goal
Target harian yang memotivasi!

- **Real-time Counter**: Hitung jumlah kata yang sudah ditulis hari ini
- **Progress Bar**: Visual progress di status bar
- **Target Fleksibel**: Atur target kata sesuai kemampuanmu (default 500 kata)
- **Achievement Notification**: Notifikasi 🎉 saat target tercapai
- **Reset Otomatis**: Counter reset setiap hari

### 💬 4. Quote to Write
Inspirasi instan untuk memulai menulis!

- **Quote Harian**: Kutipan inspiratif tentang menulis saat membuka Obsidian
- **Modal Interaktif**: Dialog cantik dengan opsi "Tulis Refleksi Saya"
- **Auto-Create Reflection**: Langsung buat note refleksi dengan template
- **15+ Kutipan**: Dari penulis terkenal seperti Stephen King, Maya Angelou, dll

### 🌳 5. Writing Garden
Gamifikasi menulis jadi menyenangkan!

- **Tanam Benih**: Setiap menulis 200+ kata = tanam benih baru
- **Tanaman Tumbuh**: Tanaman berkembang seiring konsistensi menulis
  - 🌱 Seedling (0-30%)
  - 🌿 Sprout (30-60%)
  - 🌸 Flower (60-90%)
  - 🌳 Tree (90-100%)
- **Decay System**: Tanaman layu jika tidak "disiram" (tidak menulis)
- **Garden Stats**: Lihat statistik taman virtual kamu
- **Compact Display**: Status taman di status bar

### 🤖 6. AI Writing Assistant (NEW!)
AI yang membantu menulis lebih produktif!

- **Lanjutkan Menulis**: AI melanjutkan teks dari konteks yang ada
- **Perbaiki Teks**: Improve kualitas tulisan yang dipilih
- **Ringkas Teks**: Buat ringkasan singkat dari teks panjang
- **Brainstorm Ide**: Generate 5 ide menarik untuk topik apapun
- **Custom Prompt**: Minta AI untuk tugas spesifik
- **Quick Access**: Ribbon icon untuk akses cepat
- **Flexible API**: Support Poe API dengan berbagai model (GPT-4, Claude, dll)

**Model yang didukung:**
- GPT-4o-Mini (cepat & murah)
- GPT-4o (balanced)
- Claude-3.5-Sonnet (kreatif)
- Claude-3-Opus (paling cerdas)
- Dan model lainnya via Poe API

## 🚀 Cara Install

### Install Manual

1. Download `main.js`, `manifest.json`, dan `styles.css` dari releases
2. Buat folder `.obsidian/plugins/write-all-time/` di vault kamu
3. Copy ketiga file ke folder tersebut
4. Restart Obsidian
5. Aktifkan plugin di Settings → Community Plugins

### Development

```bash
# Clone repository
git clone https://github.com/yourusername/write-all-time

# Install dependencies
npm install

# Run development mode (dengan hot reload)
npm run dev

# Build production
npm run build
```

## ⚙️ Konfigurasi

Buka Settings → Write All Time untuk mengatur:

### Streak Tracker
- Enable/disable tracking
- Minimum kata untuk streak (default: 200)
- Tampilkan di status bar

### Morning Prompt
- Enable/disable prompt otomatis
- Waktu prompt (format HH:MM)
- Folder penyimpanan prompt
- Tambah/edit pertanyaan custom

### Daily Word Goal
- Enable/disable goal tracker
- Target kata harian (default: 500)
- Tampilkan progress bar
- Notifikasi pencapaian

### Quote to Write
- Enable/disable quotes
- Tampilkan saat startup
- Folder untuk reflection notes

### Writing Garden
- Enable/disable garden
- Minimum kata untuk menanam (default: 200)
- Hari sebelum tanaman layu (default: 3)
- Tampilkan di sidebar

### AI Writing Assistant
- Enable/disable AI
- API Key (dari poe.com/api_key)
- Model selection
- Temperature (0.0-1.0)
- Max tokens
- API endpoint

## 🎮 Commands

Plugin menyediakan beberapa command yang bisa diakses via Command Palette (Ctrl/Cmd + P):

- `📝 Create Morning Writing Prompt` - Buat prompt pagi secara manual
- `💬 Show Writing Quote` - Tampilkan quote inspiratif
- `🔥 Show Writing Streak` - Lihat status streak kamu
- `🌳 Show Writing Garden` - Lihat taman virtual
- `🎯 Show Daily Word Goal Progress` - Lihat progress target harian

**AI Commands:**
- `🤖 AI Writing Assistant` - Open AI prompt modal
- `✍️ AI: Continue Writing` - Lanjutkan menulis dengan AI
- `✨ AI: Improve Selected Text` - Perbaiki teks yang dipilih
- `📋 AI: Summarize Selected Text` - Ringkas teks yang dipilih
- `💡 AI: Brainstorm Ideas` - Generate ide untuk topik

## 📊 Data Storage

Plugin menyimpan data di `.obsidian/plugins/write-all-time/data.json`:

- **Streak data**: History harian, streak count, badges
- **Garden data**: Tanaman yang tumbuh, status pertumbuhan
- **Word count**: Jumlah kata hari ini
- **Quote history**: Quote terakhir yang ditampilkan

## 🏗️ Arsitektur Modular

Plugin ini dibangun dengan struktur modular untuk memudahkan maintenance dan update:

```
src/
├── features/          # Fitur-fitur utama
│   ├── streakTracker.ts
│   ├── morningPrompt.ts
│   ├── dailyWordGoal.ts
│   ├── quoteToWrite.ts
│   └── writingGarden.ts
├── types/             # TypeScript interfaces
│   ├── settings.ts
│   └── data.ts
├── utils/             # Utility functions
│   ├── dateUtils.ts
│   └── wordCounter.ts
├── constants/         # Constants & data
│   └── quotes.ts
└── settings/          # Settings UI
    └── settingsTab.ts
```

### Menambah Fitur Baru

1. Buat module baru di `src/features/`
2. Import di `main.ts`
3. Initialize di `initializeFeatures()`
4. Tambahkan command jika perlu
5. Update settings tab

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 Changelog

### Version 1.1.0 (Latest)
- ✅ **NEW**: AI Writing Assistant integration
- ✅ Support Poe API dengan multiple models
- ✅ Quick access via ribbon icon
- ✅ 5 AI commands untuk berbagai kebutuhan
- ✅ Custom prompt interface
- ✅ Brainstorm ideas generator

### Version 1.0.0 (Initial Release)
- ✅ Write Streak Tracker dengan badge system
- ✅ Morning Writing Prompt dengan scheduler
- ✅ Daily Word Goal dengan progress bar
- ✅ Quote to Write dengan reflection notes
- ✅ Writing Garden gamification
- ✅ Modular architecture
- ✅ Comprehensive settings panel

## 📄 License

MIT License - lihat file [LICENSE](LICENSE)

## 🙏 Credits

Dibuat dengan ❤️ untuk para penulis yang ingin konsisten menulis setiap hari.

Terinspirasi dari:
- GitHub contribution graph
- Duolingo streak system
- Habitica gamification

---

**Happy Writing! ✍️🔥**
