import 'dotenv/config';
import express from 'express';
import { Telegraf, Markup } from 'telegraf';

const {
  TELEGRAM_BOT_TOKEN,
  ENABLE_WEBHOOK = 'false',
  PUBLIC_URL = '',
  PORT = '3060',
  WEBHOOK_PATH = '/webhook'
} = process.env;

if (!TELEGRAM_BOT_TOKEN) {
  console.error('Missing TELEGRAM_BOT_TOKEN in .env');
  process.exit(1);
}

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);

// === Basic commands ===
bot.start(async (ctx) => {
  await ctx.reply('Welcome! I\'m alive. Use /help to see options.');
});

bot.help(async (ctx) => {
  await ctx.reply([
    'Available commands:',
    '/start - start the bot',
    '/help  - show this help',
    '/ping  - health check',
    '/buttons - show inline buttons',
    '/echo <text> - I\'ll repeat it',
  ].join('\n'));
});

bot.command('ping', async (ctx) => {
  const t0 = Date.now();
  const msg = await ctx.reply('pong');
  const dt = Date.now() - t0;
  try {
    await ctx.telegram.editMessageText(ctx.chat.id, msg.message_id, undefined, `pong (${dt} ms)`);
  } catch (_) {}
});

bot.hears(/^\/echo (.+)/i, async (ctx) => {
  const text = ctx.match[1];
  await ctx.reply(text);
});

// Button demo
bot.command('buttons', async (ctx) => {
  await ctx.reply('Choose:', Markup.inlineKeyboard([
    [Markup.button.callback('Say Hi', 'hi'), Markup.button.callback('Say Bye', 'bye')],
  ]));
});

bot.action('hi', async (ctx) => ctx.reply('👋 Hi there!'));
bot.action('bye', async (ctx) => ctx.reply('👋 Bye!'));

// === Launch modes ===
const useWebhook = String(ENABLE_WEBHOOK).toLowerCase() === 'true';

if (useWebhook) {
  if (!PUBLIC_URL) {
    console.error('ENABLE_WEBHOOK=true but PUBLIC_URL is empty. Set it in .env');
    process.exit(1);
  }
  const app = express();
  app.use(express.json());
  app.use(bot.webhookCallback(WEBHOOK_PATH));

  const port = Number(PORT) || 3060;
  app.listen(port, async () => {
    const fullUrl = `${PUBLIC_URL}${WEBHOOK_PATH}`;
    try {
      await bot.telegram.setWebhook(fullUrl);
      console.log(`✅ Webhook set to: ${fullUrl}`);
      console.log(`🚀 Listening on http://localhost:${port}${WEBHOOK_PATH}`);
    } catch (err) {
      console.error('Failed to set webhook:', err);
      process.exit(1);
    }
  });
} else {
  // Long polling (no public URL required)
  bot.launch()
    .then(() => console.log('🚀 Bot launched in polling mode'))
    .catch((err) => {
      console.error('Failed to launch bot:', err);
      process.exit(1);
    });
}

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
