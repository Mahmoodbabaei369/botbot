
import 'dotenv/config';
import { Telegraf } from 'telegraf';

const { TELEGRAM_BOT_TOKEN, PUBLIC_URL = '', WEBHOOK_PATH = '/webhook' } = process.env;

if (!TELEGRAM_BOT_TOKEN) {
  console.error('Missing TELEGRAM_BOT_TOKEN');
  process.exit(1);
}
if (!PUBLIC_URL) {
  console.error('PUBLIC_URL is required to set webhook');
  process.exit(1);
}

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);
const url = `${PUBLIC_URL}${WEBHOOK_PATH}`;

try {
  const res = await bot.telegram.setWebhook(url);
  console.log('Webhook set:', res);
  process.exit(0);
} catch (e) {
  console.error('Error setting webhook:', e);
  process.exit(1);
}
// Note: This script is intended to be run once to set the webhook.
// After running, you can start your bot normally with the webhook configured.    
// Make sure to run this script whenever you change the PUBLIC_URL or WEBHOOK_PATH.
// You can run it with: `node src/utils/setWebhook.js` after setting the environment variables.
// Ensure that your bot is running and accessible at the specified PUBLIC_URL.        



// If you need to remove the webhook, you can use: `bot.telegram.deleteWebhook()` in your bot code.
