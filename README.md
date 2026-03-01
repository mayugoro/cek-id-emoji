# 🤖 Telegram Emoji ID Bot

Bot Telegram yang dapat menampilkan ID dari emoji biasa (Unicode) dan emoji premium/custom.

## ✨ Fitur

- ✅ Mendeteksi dan menampilkan ID emoji premium/custom
- ✅ Menampilkan Unicode untuk emoji biasa
- ✅ Mendukung sticker dan menampilkan informasinya
- ✅ Menampilkan informasi detail (hex, decimal, offset, dll)
- ✅ Interface bahasa Indonesia
- ✅ Kredensial disimpan di environment variables (tidak hardcoded)

## 📋 Prasyarat

- Node.js (versi 14 atau lebih baru)
- npm atau yarn
- Akun Telegram
- Bot Token dari [@BotFather](https://t.me/BotFather)

## 🚀 Instalasi

1. **Clone atau download repository ini**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Buat file `.env`:**
   ```bash
   cp .env.example .env
   ```

4. **Edit file `.env` dan tambahkan token bot Anda:**
   ```
   TELEGRAM_BOT_TOKEN=your_actual_bot_token_here
   ```

## 🔑 Cara Mendapatkan Bot Token

1. Buka Telegram dan cari [@BotFather](https://t.me/BotFather)
2. Kirim command `/newbot`
3. Ikuti instruksi untuk membuat bot baru
4. Salin token yang diberikan
5. Paste token ke file `.env`

## 🎯 Cara Menggunakan

### Menjalankan Bot:

**Mode Production:**
```bash
npm start
```

**Mode Development (dengan auto-reload):**
```bash
npm run dev
```

### Menggunakan Bot di Telegram:

1. Cari bot Anda di Telegram (menggunakan username yang dibuat di BotFather)
2. Klik **Start** atau kirim `/start`
3. Kirim emoji apa saja ke bot
4. Bot akan menampilkan informasi detail tentang emoji tersebut

## 📝 Command yang Tersedia

- `/start` - Memulai bot dan menampilkan pesan selamat datang
- `/help` - Menampilkan bantuan dan cara penggunaan
- `/about` - Informasi tentang bot

## 🔍 Jenis Emoji yang Didukung

### 1. Emoji Premium/Custom
Emoji premium Telegram memiliki custom emoji ID unik. Bot akan menampilkan:
- Custom Emoji ID
- Offset dan length
- Informasi tambahan

### 2. Emoji Unicode (Biasa)
Emoji standar yang menggunakan Unicode. Bot akan menampilkan:
- Unicode code points
- Decimal values
- Hex values

### 3. Sticker
Bot juga dapat mendeteksi sticker dan menampilkan:
- File ID
- File Unique ID
- Emoji terkait
- Tipe (static/animated/video)
- Status premium

## 🛡️ Keamanan

- ✅ Token bot disimpan di file `.env` (tidak di-commit ke repository)
- ✅ File `.env` sudah ditambahkan ke `.gitignore`
- ✅ Tidak ada kredensial yang di-hardcode dalam kode
- ✅ Validasi token saat bot dijalankan

## 📦 Dependencies

- `node-telegram-bot-api` - Library untuk Telegram Bot API
- `dotenv` - Untuk mengelola environment variables
- `nodemon` - Development tool untuk auto-reload (dev dependency)

## 🐛 Troubleshooting

### Bot tidak berjalan

1. Pastikan file `.env` sudah dibuat dan berisi token yang valid
2. Cek apakah token sudah benar
3. Pastikan dependencies sudah terinstall (`npm install`)

### Bot tidak merespon

1. Cek koneksi internet
2. Pastikan bot tidak di-block oleh BotFather
3. Cek console untuk error messages

### Error "TELEGRAM_BOT_TOKEN tidak ditemukan"

1. Pastikan file `.env` ada di root folder
2. Pastikan format di `.env` benar: `TELEGRAM_BOT_TOKEN=token_anda`
3. Jangan gunakan spasi atau tanda kutip

## 📄 Struktur Project

```
cek emoji id/
├── bot.js              # Script utama bot
├── package.json        # Dependencies dan scripts
├── .env.example        # Template untuk environment variables
├── .env               # File kredensial (tidak di-commit)
├── .gitignore         # File yang diabaikan git
└── README.md          # Dokumentasi ini
```

## 🤝 Kontribusi

Silakan buat issue atau pull request untuk perbaikan dan penambahan fitur.

## 📝 Lisensi

ISC

## 👨‍💻 Catatan Pengembangan

Bot ini dibuat dengan:
- Node.js
- node-telegram-bot-api library
- Polling mode untuk real-time updates
- Graceful shutdown handling

---

**Selamat menggunakan! 🎉**

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.

---

**Powered by [@Mayugoro](https://t.me/Mayugoro)**
