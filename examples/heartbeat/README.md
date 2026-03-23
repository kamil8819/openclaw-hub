# Heartbeat Monitor — авто-проверка состояния

Агент, который каждые N минут проверяет:

- Активные сессии OpenClaw
- Ошибки в логах
- Место на диске
- Доступность gateway

И отправляет алерты при проблемах.

## Конфигурация (`HEARTBEAT.md`)

```
# Проверка каждые 30 минут

- active_sessions < 3? warn
- disk_usage / > 90% alert
- free_memory < 500MB alert
- gateway reachable? restart if down
```

## Запуск

Агент автоматически запускается при старте OpenClaw, если обнаруживает `HEARTBEAT.md` в workspace.

## Формат проверок

Каждый пункт — это функция, возвращающая:
- `{ status: 'ok' }`
- `{ status: 'warn', message: '...' }`
- `{ status: 'error', message: '...' }`

Результаты пишутся в `memory/heartbeat-state.json`.

## Пример

```javascript
// custom check
module.exports = {
  name: 'MyHealthCheck',
  run: async (ctx) => {
    const mem = await ctx.system.getMemory();
    if (mem.free < 500) {
      return { status: 'error', message: `Memory low: ${mem.free}MB` };
    }
    return { status: 'ok' };
  }
};
```

## Настройка schedule

По умолчанию heartbeat запускается каждые 30 минут. Изменить можно в `openclaw.json`:

```json
{
  "agent": {
    "heartbeat": {
      "interval": 1800000 // мс
    }
  }
}
```
