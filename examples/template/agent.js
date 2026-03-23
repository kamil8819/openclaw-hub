module.exports = {
  name: 'MyAgent',
  description: 'Описание агента',
  // schedule: '*/5 * * * *', // каждые 5 минут (cron)

  run: async (ctx) => {
    // Ваш код здесь
    console.log('Агент запущен');

    // Пример: получить конфиг
    const token = ctx.config?.telegram?.botToken;

    // Пример: отправить сообщение
    // await ctx.telegram.sendMessage('496029586', 'Привет!');

    return { status: 'ok', timestamp: new Date().toISOString() };
  }
};
