# Multi-Chain Toolkit (Telegram Mini App)

A single-page, read-only tool for TRON, BSC, Ethereum and Solana:
Wallet Analyzer, Contract Status (TRON), Filter Explorer, Deployer Finder.
It is plain HTML plus one small serverless function (`api/bot.js`) for the Telegram bot features. There is no build step.

## 1. Put it on GitHub
1. Create a new repository on github.com (for example `multichain-miniapp`).
2. Upload the files from this folder (`index.html`, `vercel.json`, `README.md`) to the repository root.
   `index.html` must be at the top level, not inside a sub-folder.

## 2. Deploy on Vercel
1. Sign in at vercel.com with your GitHub account.
2. Add New > Project, then import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click Deploy.
4. Copy your HTTPS URL, for example `https://multichain-miniapp.vercel.app`.

## 3. Create the Telegram Mini App
1. Open @BotFather in Telegram. Create a bot with `/newbot` if you do not have one.
2. Send `/newapp`, choose your bot, then enter a title, a description and a 640x360 photo.
   Send `/empty` to skip the demo GIF.
3. When asked for the Web App URL, paste your Vercel URL. Choose a short name.
4. Your app opens at `https://t.me/YOUR_BOT/SHORT_NAME`.
   Optional: `/setmenubutton` puts the app in the bot's menu button.

## 4. Bot features (start message, files, alerts)
1. Upload `api/bot.js` to the repository (keep the `api` folder).
2. In the Vercel dashboard open the project, then Settings > Environment Variables. Add:
   - `BOT_TOKEN`: the token from @BotFather
   - `SETUP_KEY`: any secret word you choose
   Then redeploy.
3. Open `https://YOUR-APP.vercel.app/api/bot?key=YOUR_SETUP_KEY` once in a browser. It should show `"ok":true`.
   This sets the /start message, the /start command and the menu button.
4. Press Start in your bot chat. The app now sends exported files and alerts to that chat.

Use a bot that is only for this app, because step 3 replaces any webhook the bot already has.

## Notes
- **Never put API keys or the bot token in the repository.** Keys are saved from the Settings tab in your Telegram account storage
  (CloudStorage, with localStorage as a fallback outside Telegram). The bot token lives only in Vercel environment variables.
- The tool never asks for a private key or seed phrase and never connects a wallet. It only reads public data.
- File exports (CSV, TXT, JSON) inside Telegram are sent to your chat with the bot as a document.
- Free API keys are rate limited. Large scans can be slow or hit 429 errors. Use your own keys and RPC URLs.
- Filters and risk signals are heuristics, not guarantees.

## Alerts
The Alerts tab keeps a watchlist (saved on the device) and checks it on a timer.
It alerts on coin, USDT and USDC balance changes and on new activity, with sound, vibration, Telegram haptics
and a message in your bot chat. It only works while the app is open. For alerts when the app is closed you need a
database plus a scheduler (for example Upstash Redis and a cron service), which is not included in this version.
