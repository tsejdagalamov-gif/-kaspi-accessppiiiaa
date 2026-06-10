# Kaspi Access System

Система доступа с интеграцией Telegram для отправки кодов.

## 🚀 Особенности

- ✅ 6-значные коды доступа
- ✅ Интеграция с Telegram Bot
- ✅ Система блокировки ключей
- ✅ Responsive дизайн
- ✅ Netlify Functions backend

## 📋 Требования

- Node.js 14+
- Netlify CLI (для локального тестирования)
- Telegram Bot Token

## 🔧 Установка

### 1. Клонируйте репозиторий
```bash
git clone https://github.com/tsejdagalamov-gif/-kaspi-accessppiiiaa.git
cd -kaspi-accessppiiiaa
```

### 2. Установите зависимости
```bash
npm install
```

### 3. Создайте `.env` файл
```
TELEGRAM_BOT_TOKEN=8967456471:AAEJXUXQskYiqIAc-VcCXKBneUKqKtUcGCg
ADMIN_CHAT_ID=6152707845
```

### 4. Запустите локально
```bash
npm run dev
```

## 🌐 Развертывание на Netlify

1. Подключите репозиторий к Netlify
2. Установите переменные окружения:
   - `TELEGRAM_BOT_TOKEN` - ваш токен бота
   - `ADMIN_CHAT_ID` - ID чата администратора
3. Нажмите "Deploy"

## 📁 Структура проекта

```
.
├── public/
│   ├── index.html          # Главная страница
│   ├── access.html         # Страница ввода кода
│   ├── blocked.html        # Страница блокировки
│   └── img/
├── netlify/
│   └── functions/
│       ├── bind.js         # Проверка кода
│       └── generate-code.js # Генерация кода
├── netlify.toml
├── package.json
└── README.md
```

## 📖 Использование

### Пользователь
1. Перейдите на `/access.html`
2. Введите 6-значный код
3. Нажмите "Подтвердить код"
4. При успехе перенаправляется на `/`

### Администратор
1. Вызовите `/.netlify/functions/generate-code` для генерации кода
2. Код будет отправлен в Telegram
3. Поделитесь кодом с пользователем

## 🔐 API Endpoints

### POST `/.netlify/functions/bind`
Проверка кода доступа

**Request:**
```json
{
  "code": "123456"
}
```

**Response (успех):**
```json
{
  "success": true,
  "message": "Access granted"
}
```

**Response (ошибка):**
```json
{
  "error": "Invalid or expired code"
}
```

### GET `/.netlify/functions/generate-code`
Генерация и отправка нового кода

## 🛡️ Безопасность

- Коды действуют 15 минут
- Коды одноразовые (удаляются после использования)
- Поддержка блокировки ключей
- CORS настроен

## 📝 Заметки

- По умолчанию коды хранятся в памяти (для production используйте БД)
- Все логи отправляются в Telegram
- Поддерживается мобильная верстка

## 👨‍💻 Автор

tsejdagalamov-gif

## 📄 Лицензия

ISC
