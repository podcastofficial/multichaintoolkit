# Multi-Chain Toolkit (Telegram Mini App)

A single-page, read-only tool for TRON, BSC, Ethereum and Solana:
Wallet Analyzer, Contract Status (TRON), Filter Explorer, Deployer Finder.
It is plain HTML. There is no build step and no backend.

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

## Notes
- **Never put API keys in the repository.** The page asks for the TronGrid and Etherscan keys at the top;
  they stay in memory only and are cleared when the app closes. A public repo would expose any key you commit.
- The tool never asks for a private key or seed phrase and never connects a wallet. It only reads public data.
- Inside Telegram, file downloads are limited. The Save buttons copy the content to the clipboard instead,
  and the **Open in browser** button at the top opens the same page in your phone's browser for real downloads.
- Free API keys are rate limited. Large scans can be slow or hit 429 errors. Use your own keys and RPC URLs.
- Filters and risk signals are heuristics, not guarantees.

## Alerts
The Alerts tab keeps a watchlist (saved on the device) and checks it on a timer.
It alerts on coin, USDT and USDC balance changes and on new activity, with sound, vibration and Telegram haptics.
It only works while the app is open. For alerts when the app is closed you need a small backend
(a Vercel cron job plus a Telegram bot sending messages), which is not included in this version.
