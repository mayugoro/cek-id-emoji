require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// Validasi token dari environment variable
const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('Error: TELEGRAM_BOT_TOKEN tidak ditemukan di file .env');
  console.error('Silakan buat file .env dan tambahkan token bot Anda');
  process.exit(1);
}

// Inisialisasi bot
const bot = new TelegramBot(token, { polling: true });

console.log('Bot berjalan...');

// Handler untuk command /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const welcomeMessage = `
🤖 *Selamat datang di Emoji ID Bot!*

Bot ini dapat menampilkan ID dari emoji biasa maupun premium.

*Cara menggunakan:*
📌 Kirim emoji apa saja ke bot ini
📌 Bot akan memberikan informasi lengkap tentang emoji tersebut

*Contoh:*
Kirim emoji: 🔥
Bot akan menampilkan ID dan informasi emoji tersebut

Silakan coba kirim emoji sekarang! 👇

_Powered by @Mayugoro_
  `;
  
  bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' });
});

// Handler untuk command /help
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const helpMessage = `
ℹ️ *Bantuan - Emoji ID Bot*

*Fitur:*
✅ Mendeteksi emoji biasa
✅ Mendeteksi emoji premium/custom
✅ Menampilkan ID emoji
✅ Menampilkan informasi detail

*Cara pakai:*
1. Kirim emoji apa saja ke chat ini
2. Bot akan otomatis mendeteksi dan menampilkan ID-nya

*Command yang tersedia:*
/start - Mulai bot
/help - Tampilkan bantuan
/about - Info tentang bot
  `;
  
  bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' });
});

// Handler untuk command /about
bot.onText(/\/about/, (msg) => {
  const chatId = msg.chat.id;
  const aboutMessage = `
ℹ️ *Tentang Bot*

Bot ini dibuat untuk membantu Anda mendapatkan ID dari emoji Telegram.

*Teknologi:*
- Node.js
- node-telegram-bot-api
- dotenv

Dibuat dengan ❤️

_Powered by @Mayugoro_
  `;
  
  bot.sendMessage(chatId, aboutMessage, { parse_mode: 'Markdown' });
});

// Handler untuk pesan yang mengandung emoji
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const messageText = msg.text;
  
  // Skip jika pesan adalah command
  if (messageText && messageText.startsWith('/')) {
    return;
  }
  
  // Cek apakah ada custom emoji (premium emoji)
  if (msg.entities && msg.entities.length > 0) {
    const customEmojis = msg.entities.filter(entity => entity.type === 'custom_emoji');
    
    if (customEmojis.length > 0) {
      let response = `✨ *Emoji Premium/Custom terdeteksi!*\n\n`;
      
      customEmojis.forEach((emoji, index) => {
        response += `*Emoji #${index + 1}:*\n`;
        response += `🆔 Custom Emoji ID: \`${emoji.custom_emoji_id}\`\n`;
        response += `📍 Offset: ${emoji.offset}\n`;
        response += `📏 Length: ${emoji.length}\n\n`;
      });
      
      response += `_Tip: Anda bisa menyalin ID dengan menekan pada ID di atas_`;
      response += `\n\n_Powered by @Mayugoro_`;
      
      bot.sendMessage(chatId, response, { parse_mode: 'Markdown' });
      return;
    }
  }
  
  // Deteksi emoji biasa (Unicode emoji)
  if (messageText) {
    // Regex untuk mendeteksi emoji Unicode
    const emojiRegex = /(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/gu;
    const emojis = messageText.match(emojiRegex);
    
    if (emojis && emojis.length > 0) {
      let response = `😊 *Emoji Unicode terdeteksi!*\n\n`;
      
      // Hapus duplikat
      const uniqueEmojis = [...new Set(emojis)];
      
      uniqueEmojis.forEach((emoji, index) => {
        // Dapatkan code points
        const codePoints = Array.from(emoji)
          .map(char => char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'))
          .join('-');
        
        response += `*Emoji #${index + 1}: ${emoji}*\n`;
        response += `🆔 Unicode: \`U+${codePoints}\`\n`;
        response += `🔢 Decimal: \`${Array.from(emoji).map(c => c.codePointAt(0)).join(', ')}\`\n`;
        response += `💻 Hex: \`0x${codePoints.replace(/-/g, ', 0x')}\`\n\n`;
      });
      
      response += `_Emoji biasa menggunakan Unicode, bukan custom ID_`;
      response += `\n\n_Powered by @Mayugoro_`;
      
      bot.sendMessage(chatId, response, { parse_mode: 'Markdown' });
      return;
    }
  }
  
  // Jika pesan tidak mengandung sticker tapi mungkin mengandung emoji dalam bentuk lain
  if (msg.sticker) {
    const sticker = msg.sticker;
    let response = `🎨 *Sticker terdeteksi!*\n\n`;
    response += `🆔 File ID: \`${sticker.file_id}\`\n`;
    response += `🔗 File Unique ID: \`${sticker.file_unique_id}\`\n`;
    
    if (sticker.emoji) {
      response += `😀 Emoji terkait: ${sticker.emoji}\n`;
    }
    
    if (sticker.is_animated) {
      response += `✨ Tipe: Animated\n`;
    } else if (sticker.is_video) {
      response += `🎬 Tipe: Video\n`;
    } else {
      response += `🖼️ Tipe: Static\n`;
    }
    
    if (sticker.premium_animation) {
      response += `⭐ Premium: Ya\n`;
    }
    
    if (sticker.custom_emoji_id) {
      response += `\n💎 *Custom Emoji ID:* \`${sticker.custom_emoji_id}\`\n`;
    }
    
    response += `\n_Powered by @Mayugoro_`;
    
    bot.sendMessage(chatId, response, { parse_mode: 'Markdown' });
    return;
  }
});

// Handler untuk error
bot.on('polling_error', (error) => {
  console.error('Polling error:', error.code);
  console.error('Message:', error.message);
});

// Graceful shutdown
process.once('SIGINT', () => {
  console.log('Bot dihentikan (SIGINT)');
  bot.stopPolling();
  process.exit(0);
});

process.once('SIGTERM', () => {
  console.log('Bot dihentikan (SIGTERM)');
  bot.stopPolling();
  process.exit(0);
});
