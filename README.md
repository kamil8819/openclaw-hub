# OpenClaw Hub

Добро пожаловать в **OpenClaw** — платформу для создания автономных AI-агентов.

## Что это?

OpenClaw — это фреймворк для сборки и управления AI-ассистентами (агентами), которые могут:
- Управлять другими ботами
- Мониторить систему
- Автоматизировать задачи
- Интегрироваться с любыми сервисами через MCP

## Быстрый старт

```bash
# Установка (Node.js 18+)
npm install -g openclaw

# Инициализация
openclaw init my-agent
cd my-agent

# Запуск
openclaw run
```

## Готовые решения

- **[Ozon Scout](/examples/ozon-scout)**: Поиск аномальных цен на Ozon (без API)
- **[Telegram Bot](/examples/tg-bot)**: Бот с фильтрацией сообщений
- **[Heartbeat Monitor](/examples/heartbeat)**: Авто-проверка состояния системы
- **[MCP Integrations](/guide/integrations)**: Подключение внешних серверов

## Документация

- [Установка и настройка](/guide/install)
- [Создание агентов](/guide/agents)
- [Интеграции (MCP, Telegram)](/guide/integrations)
- [Безопасность](/guide/security)

## Пример: простой агент

```javascript
// agent.js
module.exports = {
  name: 'MyAgent',
  run: async (context) => {
    console.log('Привет, мир!');
    return 'Готово';
  }
};
```

Запуск: `openclaw run agent.js`

---

**Начни сейчас:** [Установить](/guide/install) | [Примеры](/examples)
