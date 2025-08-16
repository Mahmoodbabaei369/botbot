
import 'dotenv/config';
import { Telegraf } from 'telegraf';

const { TELEGRAM_BOT_TOKEN } = process.env;
if (!TELEGRAM_BOT_TOKEN) {
  console.error('Missing TELEGRAM_BOT_TOKEN');
  process.exit(1);
}

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);

try {
  const res = await bot.telegram.deleteWebhook({ drop_pending_updates: true });
  console.log('Webhook removed:', res);
  process.exit(0);
} catch (e) {
  console.error('Error removing webhook:', e);
  process.exit(1);
}