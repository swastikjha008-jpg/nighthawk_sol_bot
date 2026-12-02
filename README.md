<div align="center">

# 🦅 Nighthawk

### *Trade Solana tokens straight from Telegram.*

**[@nighthawk_sol_bot](https://t.me/nighthawk_sol_bot)** · a fast, wallet-in-chat trading bot for Solana

<br/>

![Telegram](https://img.shields.io/badge/Telegram-Bot-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)
![Solana](https://img.shields.io/badge/Solana-Mainnet-9945FF?style=for-the-badge&logo=solana&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20+-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

![Telegraf](https://img.shields.io/badge/Telegraf-4.16-0088CC?style=for-the-badge&logo=telegram&logoColor=white)
![Solana Web3.js](https://img.shields.io/badge/@solana/web3.js-1.x-14F195?style=for-the-badge&logo=solana&logoColor=black)
![Jupiter](https://img.shields.io/badge/Jupiter-Swap_API-C7F284?style=for-the-badge&logoColor=black)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active_Development-brightgreen?style=for-the-badge)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-ff69b4?style=for-the-badge)

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [The Menu](#-the-menu)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How It's Built](#-how-its-built)
- [Security Design](#-security-design)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Using the Bot](#-using-the-bot)
- [Roadmap](#-roadmap)
- [Disclaimer](#-disclaimer)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🦅 About

**Nighthawk** is a Solana trading bot that lives inside Telegram. Open the chat, get your own
wallet instantly, fund it, paste a token address, and swap, with no browser extensions, no tab
juggling, and no seed-phrase setup.

It's inspired by the popular Telegram trading-bot experience (think BonkBot) and built from
scratch with **TypeScript** and **Telegraf**, using **Jupiter** for best-route swaps on Solana.

> Built as a learning-in-public project: clean code, readable modules, and a design that is easy
> to extend with new trading features.

---

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🔐 | **Instant wallets** | A fresh Solana wallet is generated for every user on `/start` |
| 🛡️ | **Encrypted at rest** | Private keys are encrypted with AES-256-GCM before touching disk |
| 💸 | **Fund** | One-tap deposit screen with your copyable wallet address |
| 🪙 | **Buy** | Paste any token mint, review the quote, confirm, done |
| 🔀 | **Jupiter routing** | Best-price swaps across Solana liquidity through the Jupiter API |
| ⚙️ | **Settings** | Configurable slippage (1% / 3% / 5%) and default buy size (0.1 / 0.5 / 1 SOL) |
| 👛 | **Wallet view** | Address, live SOL balance, and a Solscan link |
| 🔑 | **Key export** | Export your private key, auto-deleted from chat after 60 seconds |
| 🤝 | **Refer friends** | Personal invite link with referral tracking |
| 🔄 | **Refresh** | Re-pull balance and wallet state anytime |
| 🛑 | **Safety checks** | Balance check before quoting, 30-second quote expiry, on-chain failure detection |

---

## 🎛️ The Menu

The main menu is a single inline keyboard, so everything is one tap away:

```
┌──────────────┬──────────────┐
│     Buy      │     Fund     │
├──────────┬───┴──────┬───────┤
│   Help   │  Refer   │Alerts │
│          │ Friends  │       │
├──────────┴────┬─────┴───────┤
│    Wallet     │  Settings   │
├───────────────┼─────────────┤
│  DCA Orders   │ Limit Orders│
├───────────────┴─────────────┤
│      🔒 [ nighthawk ]       │
├─────────────────────────────┤
│          Refresh            │
└─────────────────────────────┘
```

| Button | What it does |
|---|---|
| **Buy** | Starts the buy flow. Paste a token mint address, then review and confirm the quote |
| **Fund** | Shows your deposit address |
| **Help** | Quick guide to every feature |
| **Refer Friends** | Your personal invite link and referral count |
| **Alerts** | Price alerts *(coming soon)* |
| **Wallet** | Address, balance, Solscan link, private key export |
| **Settings** | Slippage and default buy amount |
| **DCA Orders** | Recurring buys *(coming soon)* |
| **Limit Orders** | Buy at a target price *(coming soon)* |
| **🔒 [ wallet name ]** | Shortcut to your wallet details |
| **Refresh** | Updates the screen with the latest balance |

---

## 🧰 Tech Stack

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![Telegraf](https://img.shields.io/badge/Telegraf-0088CC?style=flat-square&logo=telegram&logoColor=white)
![Solana](https://img.shields.io/badge/Solana-9945FF?style=flat-square&logo=solana&logoColor=white)
![Jupiter](https://img.shields.io/badge/Jupiter_API-C7F284?style=flat-square&logoColor=black)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)
![tsx](https://img.shields.io/badge/tsx-3178C6?style=flat-square&logo=typescript&logoColor=white)
![dotenv](https://img.shields.io/badge/dotenv-ECD53F?style=flat-square&logo=dotenv&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

</div>

| Layer | Technology | Why |
|---|---|---|
| Language | **TypeScript** (strict mode) | Type safety across wallet, swap, and bot logic |
| Runtime | **Node.js** | Native `fetch`, `crypto`, and a great async story |
| Bot framework | **Telegraf 4** | Clean middleware, inline keyboards, and callback routing |
| Blockchain | **@solana/web3.js** | Keypairs, RPC, and versioned transaction signing |
| Swaps | **Jupiter Swap API** | Best-route quotes and ready-to-sign transactions |
| Encoding | **bs58** | Base58 keys compatible with Phantom and Solflare |
| Config | **dotenv** | Environment-driven configuration |
| Tooling | **pnpm**, **tsx** | Fast installs and instant hot-reload development |

---

## 📁 Project Structure

```
nighthawk_sol_bot/
├── src/
│   ├── index.ts      # Bot entry: commands, actions, buy flow, error handling
│   ├── menu.ts       # All inline keyboards (main, wallet, settings, confirm)
│   ├── solana.ts     # Wallet creation, balances, signing, sending transactions
│   ├── jupiter.ts    # Jupiter quote and swap-transaction API client
│   ├── crypto.ts     # AES-256-GCM encryption for private keys
│   ├── store.ts      # JSON-file user storage with atomic writes
│   └── config.ts     # Environment loading and validation
├── .env.example      # Template for required configuration
├── .gitignore        # Keeps secrets and data out of git
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛠️ How It's Built

Nighthawk is deliberately split into small modules with a single responsibility each.

**`config.ts`**: Loads `.env` and validates it on startup. The bot refuses to start if the token is
missing or the encryption key isn't exactly 32 bytes (64 hex characters), so misconfiguration fails
loudly instead of silently.

**`crypto.ts`**: Wraps Node's built-in `crypto` module. Every private key is encrypted with
**AES-256-GCM** using a random 12-byte IV per encryption. GCM also produces an authentication tag,
so tampered data fails to decrypt instead of producing garbage.

**`store.ts`**: A tiny persistence layer backed by a JSON file. Writes go to a temp file and are
then atomically renamed, so a crash mid-write can't corrupt user data. The file is created with
owner-only permissions (`0600`).

**`solana.ts`**: Everything chain-related: generating keypairs, decrypting them on demand, reading
SOL balances and token decimals, validating addresses, and signing and broadcasting versioned
transactions. After sending, it waits for confirmation and **checks the result for on-chain errors**,
so a reverted swap is never reported as a success.

**`jupiter.ts`**: A thin client for Jupiter's quote and swap endpoints. It asks for the best
route for `SOL → token`, then requests a serialized transaction for the user's wallet.

**`menu.ts`**: All inline keyboards live here, so the UI is easy to restyle without touching logic.

**`index.ts`**: The Telegraf bot. It wires `/start`, `/menu`, and `/help`, every button callback,
the buy flow, referral handling, and global error handling. A middleware restricts the bot to
private chats only. Transient state (like "waiting for a token address") is kept in memory and
cleared on navigation.

### The buy flow, step by step

1. User taps **Buy** (or simply pastes a token address).
2. The bot checks the wallet has enough SOL for the amount plus network fees.
3. It fetches a Jupiter quote and the token's decimals.
4. A confirmation card shows the estimated output, price impact, and slippage.
5. On **Confirm**, the quote is converted to a swap transaction, signed with the user's
   decrypted key, sent, and confirmed.
6. The user gets a Solscan link to the transaction, or a clear error message.

---

## 🔒 Security Design

| Protection | Detail |
|---|---|
| **Encryption at rest** | AES-256-GCM, random IV per key, authenticated |
| **Key never in plaintext on disk** | Decrypted only in memory at signing time |
| **Secrets out of git** | `.env` and `data/` are git-ignored |
| **Private chats only** | Group chats are ignored by middleware |
| **Quote expiry** | Quotes older than 30 seconds are rejected |
| **Balance guard** | Buys are blocked if funds can't cover amount plus fees |
| **Safe key export** | Export messages auto-delete after 60 seconds |
| **HTML-escaped errors** | Prevents malformed messages from breaking the chat UI |

> ⚠️ **This is a custodial design**: the bot's operator holds users' encrypted keys. Treat
> `ENCRYPTION_KEY` as a root secret. If it leaks, every stored wallet is at risk. If it's lost,
> every stored wallet is unrecoverable.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20 or newer
- **pnpm** (`npm i -g pnpm`)
- A Telegram account
- A bot token from [@BotFather](https://t.me/BotFather)
- A Solana RPC endpoint (the public one works for testing; use Helius or QuickNode for production)

### 1. Clone and install

```bash
git clone https://github.com/swastikjha008-jpg/nighthawk_sol_bot.git
cd nighthawk_sol_bot
pnpm install
```

### 2. Create your bot

1. Open [@BotFather](https://t.me/BotFather) and send `/newbot`
2. Choose a name and a username ending in `bot`
3. Copy the token it gives you

### 3. Configure

```bash
cp .env.example .env        # Windows: copy .env.example .env
```

Generate an encryption key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then fill in `.env` (see the table below).

### 4. Run

```bash
pnpm dev
```

You should see `Bot is running…`. Open your bot in Telegram and send `/start`.

### Production build

```bash
pnpm build
pnpm start
```

---

## 🔧 Environment Variables

| Variable | Required | Description |
|---|:---:|---|
| `BOT_TOKEN` | ✅ | Token from @BotFather |
| `BOT_USERNAME` | ✅ | Bot username **without** `@` (used for referral links) |
| `ENCRYPTION_KEY` | ✅ | 64 hex characters (32 bytes) used to encrypt wallet keys |
| `SOLANA_RPC_URL` | ➖ | RPC endpoint. Defaults to the public mainnet-beta RPC |
| `DATA_FILE` | ➖ | Path to the user data file. Defaults to `./data/users.json` |

---

## 📱 Using the Bot

1. Send **/start** to [@nighthawk_sol_bot](https://t.me/nighthawk_sol_bot). Your wallet is created automatically.
2. Tap **Fund** and send some SOL to your wallet address.
3. Tap **Refresh** to see your updated balance.
4. Open **Settings** to choose your slippage and default buy amount.
5. Tap **Buy** (or paste a token mint directly), review the quote, and tap **Confirm Buy**.
6. Track the transaction through the Solscan link you receive.

### Commands

| Command | Description |
|---|---|
| `/start` | Create your wallet and open the main menu |
| `/menu` | Show the main menu |
| `/help` | How the bot works |

---

## 🗺️ Roadmap

- [x] Wallet generation with encrypted storage
- [x] Fund, Wallet, and Settings screens
- [x] Buy flow through Jupiter
- [x] Referral links and tracking
- [ ] Sell flow and token positions
- [ ] Limit orders (price-polling worker)
- [ ] DCA scheduler
- [ ] Price alerts
- [ ] Referral fee sharing
- [ ] PostgreSQL and Prisma storage
- [ ] Webhook deployment and Docker image
- [ ] Rate limiting and monitoring

---

## ⚠️ Disclaimer

This project is for **educational purposes**. Trading cryptocurrency, especially low-liquidity
tokens, carries a high risk of loss. Swaps execute on **Solana mainnet** with real funds.

- Never deposit more than you can afford to lose.
- Test with very small amounts first.
- Running a custodial service may carry legal and regulatory obligations in your region.
- The authors accept no liability for losses of any kind.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m "feat: add amazing feature"`
4. Push: `git push origin feat/amazing-feature`
5. Open a Pull Request

---

## 👤 Author

**Swastik Jha**, aspiring full-stack developer from Lucknow, India

[![GitHub](https://img.shields.io/badge/GitHub-swastikjha008--jpg-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/swastikjha008-jpg)

---

<div align="center">

**If you like this project, give it a ⭐ on GitHub!**

Made with 🦅 and ☕ · Powered by Solana

</div>
