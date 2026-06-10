const fetch = require('node-fetch');

// Telegram Bot Token
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8967456471:AAEJXUXQskYiqIAc-VcCXKBneUKqKtUcGCg';
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || '6152707845';

// Временное хранилище кодов (в production используйте базу данных)
const codeStore = {};

function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function sendToTelegram(text) {
  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: ADMIN_CHAT_ID,
        text: text,
        parse_mode: 'HTML'
      })
    });
    return response.ok;
  } catch (error) {
    console.error('Telegram error:', error);
    return false;
  }
}

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const code = generateCode();
    const expiresAt = Date.now() + 15 * 60 * 1000; // 15 минут
    
    codeStore[code] = { expiresAt, used: false };

    // Отправляем код в Telegram
    const message = `🔑 <b>Новый код доступа</b>\n\n<code>${code}</code>\n\nВремя истечения: 15 минут`;
    await sendToTelegram(message);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        success: true, 
        message: 'Code generated and sent to Telegram',
        code: code // Для разработки
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Server error' })
    };
  }
};
