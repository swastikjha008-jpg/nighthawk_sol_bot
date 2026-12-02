# Solana Telegram Trading Bot (Telegraf + TypeScript)

A BonkBot-style Telegram bot. Each user gets a bot-managed Solana wallet (encrypted at rest),
can fund it, set slippage / default buy size, and buy tokens through Jupiter.

## Menu

```
[ Buy ]        [ Fund ]
[ Help ] [ Refer Friends ] [ Alerts ]
[ Wallet ]     [ Settings ]
[ DCA Orders ] [ Limit Orders ]
[ 🔒 wallet-name ]
[ Refresh ]
```

## Status

| Feature | Status |
|---|---|
| Wallet generation (AES-256-GCM encrypted) | ✅ |
| Fund / Wallet / Export key | ✅ |
| Settings (slippage, buy amount) | ✅ |
| Buy via Jupiter (quote → confirm → swap) | ✅ |
| Refer Friends (deep-link tracking) | ✅ |
| Sell, positions | 🚧 |
| Alerts, DCA Orders, Limit Orders | 🚧 placeholders |

## Setup

```bash
pnpm install        # or npm install
cp .env.example .env
# fill BOT_TOKEN, BOT_USERNAME, ENCRYPTION_KEY, SOLANA_RPC_URL
pnpm dev
```

Generate an encryption key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Production notes (read before going live)

- This is a **custodial** bot: you hold users' keys. Treat `ENCRYPTION_KEY` like a root secret
  (use a secrets manager / KMS, never commit it).
- Replace the JSON file store with PostgreSQL (e.g. Prisma) before real users.
- Use a paid RPC endpoint; the public one is rate limited.
- Jupiter swaps run on **mainnet only**. Test with tiny amounts.
- Add rate limiting, a webhook deployment, and monitoring.
- Check the legal/regulatory requirements for running a custodial trading service in your region.

## Roadmap

- [ ] Sell flow + token positions
- [ ] Limit orders (price polling worker)
- [ ] DCA scheduler (cron / BullMQ)
- [ ] Price alerts
- [ ] Referral fee share
- [ ] Postgres + Prisma storage

## License

MIT
