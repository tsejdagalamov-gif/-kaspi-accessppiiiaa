const fetch = require('node-fetch');

// Коды хранятся в памяти (для production используйте базу данных)
const codes = new Map();
const blockedKeys = new Set();

// Telegram Bot Token
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8967456471:AAEJXUXQskYiqIAc-VcCXKBneUKqKtUcGCg';
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID || '6152707845';

// Функция для генерации 6-значного кода
function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Функция для отправки сообщения в Telegram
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

// Обработчик запроса на получение кода
exports.handler = async (event) => {
  // CORS headers
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  // Обработка preflight запроса
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const body = JSON.parse(event.body);
    const { code } = body;

    // Валидация
    if (!code || code.length !== 6 || !/^\d{6}$/.test(code)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid code format' })
      };
    }

    // Проверка кода
    if (codes.has(code)) {
      const codeData = codes.get(code);
      codes.delete(code); // Код использован, удаляем
      
      if (blockedKeys.has(codeData.keyId)) {
        return {
          statusCode: 403,
          headers,
          body: JSON.stringify({ error: 'key_blocked' })
        };
      }

      // Успешная проверка
      await sendToTelegram(`✅ <b>Успешный вход</b>\nКод: <code>${code}</code>\nВремя: ${new Date().toLocaleString('ru-RU')}`);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, message: 'Access granted' })
      };
    } else {
      // Код не найден
      await sendToTelegram(`❌ <b>Неверный код</b>\nПопытка: <code>${code}</code>\nВремя: ${new Date().toLocaleString('ru-RU')}`);
      
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ error: 'Invalid or expired code' })
      };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Server error' })
    };
  }
};

// Экспортируем функции для использования
exports.generateCode = generateCode;
exports.codes = codes;
exports.blockedKeys = blockedKeys;
