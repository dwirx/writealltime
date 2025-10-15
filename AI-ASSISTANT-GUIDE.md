# 🤖 AI Writing Assistant - Panduan Lengkap

## Apa itu AI Writing Assistant?

AI Writing Assistant adalah fitur cerdas yang membantu Anda menulis lebih baik, lebih cepat, dan lebih kreatif menggunakan teknologi AI dari Poe API. Dengan GPT-5-mini sebagai model default, Anda bisa mendapatkan bantuan untuk berbagai kebutuhan menulis.

## Cara Mengaktifkan

### 1. Dapatkan API Key

1. Kunjungi **[poe.com/api_key](https://poe.com/api_key)**
2. Login dengan akun Poe Anda (atau buat akun baru)
3. Klik **"Generate API Key"**
4. Copy API key yang dihasilkan (format: `sk-...`)

### 2. Konfigurasi Plugin

1. Buka **Settings** → **Write All Time**
2. Scroll ke bagian **🤖 AI Writing Assistant**
3. **Enable AI Assistant**: Toggle ke ON
4. **Show in Ribbon**: Toggle ke ON (untuk icon di sidebar)
5. **API Key**: Paste API key Anda
6. **AI Model**: Biarkan default `GPT-5-mini` (atau pilih model lain)
7. **Temperature**: Atur kreativitas (0.7 = balanced)
8. **Max Tokens**: Panjang response (default 2000)
9. Klik **Test API** untuk verifikasi koneksi

## Cara Menggunakan

### Metode 1: Ribbon Icon (Tercepat) ⚡

1. Klik icon **🤖** di sidebar kiri
2. Modal AI Assistant akan terbuka
3. Ketik atau paste teks di area input
4. Pilih aksi yang Anda inginkan

### Metode 2: Command Palette

1. Tekan `Ctrl/Cmd + P` untuk membuka command palette
2. Ketik `AI Writing Assistant`
3. Pilih:
   - **Open AI Writing Assistant**: Buka modal kosong
   - **AI Writing Assistant with Selection**: Gunakan teks yang dipilih

### Metode 3: Dengan Selection

1. Pilih teks di editor Obsidian
2. Tekan `Ctrl/Cmd + P`
3. Pilih **AI Writing Assistant with Selection**
4. Teks akan otomatis masuk ke area input

## Fitur & Aksi

### ✍️ Perbaiki Teks (Improve)
- Memperbaiki grammar, ejaan, dan struktur kalimat
- Membuat tulisan lebih jelas dan profesional
- **Contoh**: "saya mau pergi ke pasar beli sayur" → "Saya ingin pergi ke pasar untuk membeli sayur"

### ➡️ Lanjutkan Menulis (Continue)
- Melanjutkan tulisan berdasarkan konteks
- Membantu mengatasi writer's block
- **Contoh**: "Di pagi yang cerah..." → AI melanjutkan cerita

### 📋 Ringkas (Summarize)
- Membuat ringkasan dari teks panjang
- Ekstrak poin-poin penting
- **Contoh**: Artikel 1000 kata → Ringkasan 150 kata

### 💡 Brainstorm Ide (Ideas)
- Menghasilkan ide-ide baru dari topik
- Eksplorasi perspektif berbeda
- **Contoh**: "Teknologi AI" → 10 ide artikel tentang AI

### 📖 Kembangkan (Expand)
- Mengembangkan poin-poin menjadi paragraf lengkap
- Menambah detail dan konteks
- **Contoh**: "Manfaat olahraga" → 3 paragraf detail

### ✔️ Perbaiki Grammar
- Fokus pada tata bahasa dan ejaan
- Mempertahankan gaya penulisan asli
- **Contoh**: Koreksi kesalahan tanpa mengubah makna

### 🎯 Custom Prompt
- Buat instruksi AI sesuai kebutuhan
- Fleksibilitas maksimal
- **Contoh**: "Ubah tone menjadi lebih formal" atau "Terjemahkan ke bahasa Inggris"

## Tips & Trik

### 1. Gunakan Context yang Jelas
```
❌ Buruk: "tulis tentang ini"
✅ Baik: "Tulis paragraf pembuka artikel tentang manfaat meditasi untuk produktivitas"
```

### 2. Eksperimen dengan Temperature
- **0.0 - 0.3**: Fokus, faktual, konsisten (untuk teknis)
- **0.4 - 0.7**: Balanced, kreatif tapi terkendali (untuk umum)
- **0.8 - 1.0**: Sangat kreatif, variatif (untuk cerita)

### 3. Iterasi dan Refine
1. Gunakan AI untuk draft awal
2. Edit dan personalisasi
3. Gunakan lagi untuk polish

### 4. Kombinasi Aksi
1. Brainstorm ide → Pilih yang menarik
2. Kembangkan menjadi outline
3. Lanjutkan menulis untuk setiap bagian
4. Perbaiki grammar di akhir

## Workflow Umum

### Menulis Artikel Blog
```
1. Brainstorm → List 10 ide artikel
2. Pilih 1 ide → Kembangkan menjadi outline
3. Setiap poin outline → Lanjutkan menjadi paragraf
4. Seluruh artikel → Perbaiki grammar
5. Ringkas → Buat excerpt/meta description
```

### Menulis Catatan Meeting
```
1. Paste raw notes → Perbaiki struktur
2. Ringkas → Ekstrak action items
3. Custom: "Buat list action items dengan deadline"
```

### Menulis Kreatif (Cerita/Novel)
```
1. Brainstorm → Character ideas, plot twists
2. Outline chapter → Kembangkan
3. Writer's block → Lanjutkan dengan AI
4. Edit → Perbaiki dialog dan deskripsi
```

## Mengelola Output

### Copy Output
1. Klik tombol **📋 Copy**
2. Output disalin ke clipboard
3. Paste ke aplikasi lain

### Insert ke Editor
1. Klik tombol **➕ Insert**
2. Output langsung masuk ke cursor position di editor Obsidian
3. Edit sesuai kebutuhan

### Save ke Note Baru
1. Copy output
2. `Ctrl/Cmd + N` (new note)
3. Paste dan save

## Model AI yang Tersedia

| Model | Kecepatan | Biaya | Cocok untuk |
|-------|-----------|-------|-------------|
| **GPT-5-mini** ⭐ | ⚡⚡⚡ Fast | 💰 Murah | Umum, sehari-hari |
| GPT-4o-Mini | ⚡⚡⚡ Fast | 💰 Murah | Quick tasks |
| GPT-4o | ⚡⚡ Medium | 💰💰 Medium | Balanced quality |
| Claude-3.5-Sonnet | ⚡⚡ Medium | 💰💰 Medium | Kreatif, natural |
| Claude-3-Opus | ⚡ Slow | 💰💰💰 Mahal | Complex, deep analysis |

## Troubleshooting

### API Key Error
- ✅ Cek API key valid di [poe.com/api_key](https://poe.com/api_key)
- ✅ Pastikan copy tanpa spasi di awal/akhir
- ✅ Klik **Test API** untuk verifikasi

### Connection Timeout
- ✅ Cek koneksi internet
- ✅ Coba lagi setelah beberapa detik
- ✅ Periksa firewall/proxy settings

### Response Terlalu Pendek
- ✅ Naikkan **Max Tokens** (default 2000 → 3000)
- ✅ Buat prompt lebih spesifik

### Response Tidak Relevan
- ✅ Turunkan **Temperature** (0.7 → 0.4)
- ✅ Perjelas instruksi di prompt
- ✅ Tambah context lebih detail

### Icon Tidak Muncul di Ribbon
- ✅ Cek **Show in Ribbon** toggle di Settings
- ✅ Pastikan **Enable AI Assistant** ON
- ✅ Reload Obsidian

## Privacy & Keamanan

⚠️ **Penting untuk Diketahui:**

1. **Data yang Dikirim**: Teks yang Anda input akan dikirim ke Poe API
2. **API Key**: Disimpan lokal di Obsidian vault Anda
3. **No Logging**: Plugin tidak menyimpan history chat
4. **Best Practice**: 
   - Jangan input data sensitif/rahasia
   - Jangan share API key dengan orang lain
   - Review output AI sebelum dipublish

## Biaya & Quota

- Poe API menggunakan sistem credit/token
- Setiap request mengurangi quota Anda
- Cek saldo di [poe.com/account](https://poe.com/account)
- Model berbeda = biaya berbeda
- GPT-5-mini paling ekonomis untuk penggunaan harian

## Support & Feedback

Jika Anda menemukan bug atau punya saran:
- Buka issue di GitHub repository
- Hubungi developer via email/discord
- Share feedback di community forum

---

**Happy Writing with AI! ✍️🤖**

*Terakhir diupdate: 2024*
