
# Telegram Bot JS Workspace

A minimal, production-friendly starter for a Telegram bot in Node.js (JavaScript) using [Telegraf](https://telegraf.js.org/). It can run in **polling** mode (simplest) or **webhook** mode (via a local tunnel like `ngrok` or `cloudflared`).

## 1) Prerequisites
- Node.js 18+
- A Telegram Bot token from **@BotFather** (save it as `TELEGRAM_BOT_TOKEN`)
- Optional for webhooks: a tunnel URL (e.g., from `ngrok http 3000` or `cloudflared tunnel --url http://localhost:3000`)

## 2) Setup
```bash
# install dependencies
npm install

# copy env template and fill in your values
cp .env.example .env
# edit .env and set TELEGRAM_BOT_TOKEN=123456:ABC...
```

## 3) Run in polling mode (recommended to start)
```bash
# make sure ENABLE_WEBHOOK=false in .env
npm run start
# or for auto-reload during development
npm run dev
```
The bot will start and use long polling (no tunnel needed).

## 4) Run in webhook mode (via a local tunnel)
1. Start the local server:
```bash
# set ENABLE_WEBHOOK=true in .env
# set PORT=3000 (default) or any free port
npm run start
```
2. Start your tunnel (choose one):
```bash
# Example: ngrok
ngrok http 3000

# Example: cloudflared
cloudflared tunnel --url http://localhost:3000
```
3. Put the public HTTPS URL into `.env` as `PUBLIC_URL`, e.g.
```
PUBLIC_URL=https://<random-subdomain>.ngrok.io
```
4. Set the Telegram webhook:
```bash
npm run set:webhook
```
To disable the webhook and go back to polling, run:
```bash
npm run unset:webhook
```

## 5) Slash commands
Update the command list quickly with @BotFather (or via code) to include `/start`, `/help`, `/ping`.

## 6) Project structure
```
.
├── .env.example
├── package.json
├── README.md
└── src
    ├── bot.js
    └── utils
        ├── setWebhook.js
        └── unsetWebhook.js
```

## 7) Notes
- In webhook mode, your bot must be reachable via HTTPS. A tunnel provides a temporary public URL that forwards to your local machine.
- Remember to **keep your token secret** and never commit `.env` to public repositories.
