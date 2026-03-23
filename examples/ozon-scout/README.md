# Ozon Scout — поиск аномальных цен

Агент для поиска ошибочных цен на Ozon (падение >85% и >3000₽).

## Что делает

- Сканирует категории Ozon (смартфоны, TVs, техника)
- Сравнивает текущие цены с историей
- Обнаруживает аномальные падения (возможные баги)
- Присылает алерты в Telegram

## Требования

- Node.js 18+
- Telegram Bot Token (уже есть)
- (опционально) прокси для обхода блокировок

## Установка

```bash
git clone https://github.com/yourname/ozon-scout.git
cd ozon-scout
npm install
```

## Конфигурация

Отредактируйте `config.json`:

```json
{
  "telegram": {
    "botToken": "YOUR_BOT_TOKEN",
    "chatId": "YOUR_CHAT_ID"
  },
  "ozon": {
    "categories": ["smartfony-15502", "televizory-15528"],
    "delayMin": 3000,
    "delayMax": 8000
  },
  "monitor": {
    "interval": 900000,
    "minDiscountPercent": 85,
    "minPriceDifference": 3000
  }
}
```

## Запуск

```bash
npm start
```

Агент запустится и начнёт сканирование каждые 15 минут.

## Примечания

- Без прокси Ozon может блокировать запросы. Рекомендуется использовать residential proxy.
- Для массового сканирования (>50k товаров) нужен прокси-роутер.

## Лицензия

MIT
