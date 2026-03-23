# Agent Template — шаблон для создания агентов

Базовый шаблон, с которого можно начать разработку своего агента.

## Структура

```
my-agent/
├── agent.js          # главный файл агента
├── config.json       # конфигурация (опционально)
├── README.md         # описание
└── package.json      # зависимости (если нужны)
```

## agent.js

```javascript
module.exports = {
  // Имя агента (опционально)
  name: 'MyAgent',

  // Расписание (cron-выражение) — опционально
  // schedule: '*/5 * * * *', // каждые 5 минут

  // Основная функция
  run: async (ctx) => {
    // ctx содержит:
    // - ctx.telegram (бот для отправки сообщений)
    // - ctx.log (логгер)
    // - ctx.config (конфиг)
    // - ctx.system (информация о системе)

    console.log('Агент запущен');

    // Пример: отправить сообщение в Telegram
    await ctx.telegram.sendMessage('496029586', 'Привет!');

    // Вернуть результат (сохранится в лог)
    return { status: 'ok', time: new Date().toISOString() };
  }
};
```

## Конфиг (config.json)

```json
{
  "telegram": {
    "botToken": "YOUR_BOT_TOKEN"
  },
  "custom": {
    "apiKey": "secret"
  }
}
```

## Доступ к конфигу

```javascript
run: async (ctx) => {
  const token = ctx.config.telegram.botToken;
  // ...
}
```

## Запуск

```bash
openclaw run agent.js
```

## Развёртывание

Для постоянной работы используйте systemd или pm2:

```bash
pm2 start agent.js --name my-agent
pm2 save
pm2 startup
```

## Логи

Логи пишутся в `~/.openclaw/agents/<agent-name>/logs/`.

## Дополнительно

- Используйте `ctx.log.info()`, `ctx.log.error()` для структурированного лога
- Для долгих задач возвращайте Promise
- Обрабатывайте ошибки (try/catch) — агентик не должен падать
