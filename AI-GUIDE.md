# 🤖 AI Writing Assistant - User Guide

## 📋 Daftar Isi

1. [Setup API Key](#setup-api-key)
2. [Cara Menggunakan](#cara-menggunakan)
3. [Fitur-Fitur](#fitur-fitur)
4. [Tips & Tricks](#tips--tricks)
5. [Troubleshooting](#troubleshooting)

---

## 🔑 Setup API Key

### Langkah 1: Dapatkan API Key dari Poe

1. Kunjungi [poe.com/api_key](https://poe.com/api_key)
2. Login ke akun Poe kamu
3. Klik "Generate API Key"
4. Copy API key yang muncul (format: `sk-...`)

### Langkah 2: Masukkan ke Obsidian

1. Buka **Settings** → **Write All Time**
2. Scroll ke bagian **🤖 AI Writing Assistant**
3. Paste API key ke field **API Key**
4. Pilih **Model** yang ingin digunakan
5. Done! ✅

---

## 🎯 Cara Menggunakan

### Via Ribbon Icon (Tercepat!)

1. Klik icon 🤖 di sidebar kiri
2. Modal AI Assistant terbuka
3. Pilih quick action atau tulis custom prompt
4. AI akan generate response langsung di note kamu

### Via Command Palette

1. Tekan `Ctrl/Cmd + P`
2. Ketik "AI" untuk lihat semua command
3. Pilih command yang sesuai
4. AI langsung bekerja!

---

## ✨ Fitur-Fitur

### 1. ✍️ Continue Writing

**Cara Pakai:**
- Tulis beberapa paragraf
- Letakkan cursor di akhir teks
- Command: "AI: Continue Writing"
- AI akan melanjutkan dengan gaya yang sama

**Best For:**
- Writer's block
- Butuh inspirasi lanjutan
- Stuck di tengah cerita

**Example:**
```
[Teks Anda]
"Pagi itu Jakarta tampak lebih sepi dari biasanya..."

[AI Continues]
"Suara klakson yang biasanya memenuhi jalan raya kini 
hanya terdengar samar. Aku berjalan menyusuri trotoar..."
```

### 2. ✨ Improve Text

**Cara Pakai:**
- Pilih/highlight teks yang ingin diperbaiki
- Command: "AI: Improve Selected Text"
- AI akan rewrite dengan lebih baik

**Best For:**
- Draft pertama yang kasar
- Bahasa yang kurang jelas
- Kalimat yang berbelit-belit

**Before:**
```
Saya mau jelasin tentang cara buat aplikasi yang bagus 
itu gimana supaya user bisa pake dengan mudah dan ga 
bingung sama fitur-fiturnya
```

**After (AI Improved):**
```
Berikut cara membuat aplikasi yang user-friendly:
1. Interface yang intuitif
2. Navigasi yang jelas
3. Fitur yang mudah dipahami
```

### 3. 📋 Summarize Text

**Cara Pakai:**
- Pilih teks panjang yang ingin diringkas
- Command: "AI: Summarize Selected Text"
- Ringkasan muncul di bawah teks asli

**Best For:**
- Artikel panjang
- Meeting notes
- Research papers

**Example:**
```
[Teks panjang 500 kata]

**Ringkasan:**
Poin utama:
1. ...
2. ...
3. ...
```

### 4. 💡 Brainstorm Ideas

**Cara Pakai:**
- Command: "AI: Brainstorm Ideas"
- Masukkan topik
- AI generate 5 ide menarik

**Best For:**
- Mulai project baru
- Content planning
- Creative writing

**Example Input:**
```
Topic: "productivity tips"
```

**AI Output:**
```
1. 5 Morning Routines of Successful People
2. Pomodoro Technique: Complete Guide
3. Digital Minimalism for Better Focus
4. Time Blocking: From Theory to Practice
5. Productivity Apps Comparison 2025
```

### 5. 🤖 Custom Prompt

**Cara Pakai:**
- Klik ribbon icon 🤖
- Tulis instruksi custom
- Click "Generate"

**Example Prompts:**
```
"Buatkan outline untuk artikel tentang [topik]"
"Jelaskan konsep [X] dengan analogi sederhana"
"Berikan 3 cara untuk meningkatkan [skill]"
"Tulis intro yang menarik untuk [topik]"
"Convert bullet points ini jadi paragraf narasi"
```

---

## 🎨 Model Selection

### GPT-4o-Mini (Recommended)
- ⚡ **Cepat**: Response dalam 2-3 detik
- 💰 **Murah**: Hemat credit
- 🎯 **Akurat**: Untuk tasks umum
- **Best For**: Continue writing, improve text, daily use

### GPT-4o
- ⚖️ **Balanced**: Speed vs quality
- 📝 **Good**: Writing quality tinggi
- 💵 **Affordable**: Harga sedang
- **Best For**: Important writing, professional content

### Claude-3.5-Sonnet
- 🎨 **Kreatif**: Creative writing terbaik
- 📚 **Natural**: Bahasa sangat natural
- 💡 **Smart**: Brainstorming excellent
- **Best For**: Fiction, creative content, brainstorming

### Claude-3-Opus
- 🧠 **Tercerdas**: Paling advanced
- 🎓 **Complex**: Handle tugas kompleks
- 💎 **Premium**: Kualitas tertinggi
- **Best For**: Research, analysis, complex writing

---

## ⚙️ Advanced Settings

### Temperature (0.0 - 1.0)

**0.0 - 0.3**: Fokus & Konsisten
- Predictable output
- Best for: summaries, technical writing

**0.4 - 0.7**: Balanced (Default)
- Mix creativity & accuracy
- Best for: general writing

**0.8 - 1.0**: Kreatif & Varied
- More creative & unpredictable
- Best for: creative writing, brainstorming

### Max Tokens

- **500**: Short responses
- **1000**: Medium (Default) ✅
- **2000+**: Long responses

⚠️ Higher tokens = more credits used

---

## 💡 Tips & Tricks

### 1. Context Matters
AI bekerja lebih baik dengan context yang jelas:

❌ Bad:
```
"Continue writing"
```

✅ Good:
```
[300 kata tentang topik X]
"Continue writing..." (AI punya context!)
```

### 2. Be Specific
Semakin spesifik prompt, semakin baik hasil:

❌ Vague:
```
"Tulis tentang produktivitas"
```

✅ Specific:
```
"Tulis 5 tips produktivitas untuk remote workers, 
fokus pada time management dan work-life balance"
```

### 3. Iterate
Gunakan AI berkali-kali untuk refine:

1. Generate draft dengan AI
2. Edit manual
3. Improve lagi dengan AI
4. Final touch manual

### 4. Combine Features
Workflow powerful:

```
1. Brainstorm Ideas → Pilih 1 ide
2. Custom Prompt → "Buatkan outline untuk [ide]"
3. Continue Writing → Tulis tiap section
4. Improve Text → Polish final draft
```

### 5. Save Good Prompts
Simpan prompts yang work well:

```md
## My AI Prompts

- "Explain [concept] using real-world analogy"
- "Convert these notes into structured article"
- "Rewrite in [tone]: professional/casual/academic"
```

---

## 🐛 Troubleshooting

### "API Key belum diatur"

**Solution:**
1. Check Settings → Write All Time → AI Assistant
2. Pastikan API key sudah diisi
3. Format harus: `sk-...`

### "API Error: 401"

**Cause:** Invalid API key

**Solution:**
1. Generate API key baru di poe.com
2. Replace di settings

### "API Error: 429"

**Cause:** Rate limit exceeded (terlalu banyak request)

**Solution:**
1. Tunggu beberapa menit
2. Upgrade Poe subscription untuk limit lebih tinggi

### "No response dari AI"

**Solution:**
1. Check koneksi internet
2. Coba model lain
3. Restart Obsidian

### "Response terlalu pendek"

**Solution:**
1. Increase Max Tokens di settings
2. Be more specific dalam prompt
3. Provide more context

### "Response tidak relevan"

**Solution:**
1. Provide clearer context
2. Rewrite prompt lebih specific
3. Try different temperature setting
4. Use different model

---

## 🎯 Best Practices

### DO ✅

- ✅ Provide context (surrounding text)
- ✅ Be specific in prompts
- ✅ Review & edit AI output
- ✅ Use appropriate model for task
- ✅ Experiment with settings

### DON'T ❌

- ❌ Expect perfect output first try
- ❌ Copy-paste without editing
- ❌ Use highest temp for everything
- ❌ Overuse (waste credits)
- ❌ Share API key dengan orang lain

---

## 💰 Credit Management

### Tips Hemat Credit:

1. **Use GPT-4o-Mini** untuk tasks sederhana
2. **Lower Max Tokens** jika tidak butuh response panjang
3. **Be Specific** to avoid regenerating
4. **Batch Similar Tasks** instead of many small requests
5. **Edit Manually** instead of regenerating

### Typical Credit Usage:

| Task | Model | Tokens | Credits |
|------|-------|--------|---------|
| Continue Writing (200 words) | GPT-4o-Mini | ~300 | ~0.001 |
| Improve Text (100 words) | GPT-4o-Mini | ~200 | ~0.0007 |
| Brainstorm Ideas | Claude-3.5 | ~400 | ~0.006 |
| Long Article (1000 words) | GPT-4o | ~1500 | ~0.015 |

---

## 🚀 Workflows

### 1. Blog Post Creation

```
1. Brainstorm Ideas → Choose topic
2. Custom: "Buatkan outline untuk [topic]"
3. Continue Writing each section
4. Improve Text untuk polish
5. Summarize untuk meta description
```

### 2. Research Notes

```
1. Write main points manually
2. Expand each point with "Continue Writing"
3. Summarize entire document
4. Use summary as TL;DR
```

### 3. Creative Writing

```
1. Write opening paragraph
2. Continue Writing for story progression
3. When stuck → Brainstorm plot ideas
4. Polish with Improve Text
```

### 4. Content Repurposing

```
1. Have long-form content
2. Summarize into key points
3. Custom: "Convert to tweet thread"
4. Custom: "Make Instagram caption"
```

---

## 📞 Support

Jika masih ada masalah:

1. Check [Poe API Status](https://status.poe.com)
2. Review plugin settings
3. Restart Obsidian
4. Check console (Ctrl+Shift+I) untuk error messages

---

**Happy Writing with AI! 🤖✍️**
