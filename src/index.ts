import { Context, Telegraf } from "telegraf";
import { config } from "./config";
import { store, UserRecord } from "./store";
import {
  createUser,
  exportSecretBase58,
  getMintDecimals,
  getSolBalance,
  isValidAddress,
  signAndSend,
} from "./solana";
import { buildSwapTx, getQuote, JupQuote } from "./jupiter";
import { backButton, confirmBuyMenu, mainMenu, settingsMenu, walletMenu } from "./menu";

const bot = new Telegraf(config.botToken);

// ---------- per-user transient state (not persisted) ----------
type Pending =
  | { type: "awaiting_mint" }
  | { type: "quote"; mint: string; decimals: number; quote: JupQuote; expires: number };
const pending = new Map<number, Pending>();

// ---------- helpers ----------
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const html = { parse_mode: "HTML" as const, link_preview_options: { is_disabled: true } };

async function render(ctx: Context, text: string, keyboard?: ReturnType<typeof mainMenu>) {
  const extra = { ...html, ...(keyboard ?? {}) };
  if (ctx.callbackQuery) {
    try {
      await ctx.editMessageText(text, extra);
    } catch (e: any) {
      if (!String(e?.description ?? e).includes("message is not modified")) throw e;
    }
  } else {
    await ctx.reply(text, extra);
  }
}

function getUser(ctx: Context): UserRecord {
  const id = ctx.from!.id;
  return store.get(id) ?? createUser(id);
}

async function homeText(user: UserRecord): Promise<string> {
  let bal = "unavailable";
  try {
    bal = (await getSolBalance(user.publicKey)).toFixed(4);
  } catch {}
  return [
    `<b>Welcome to your Solana trading bot</b>`,
    ``,
    `Paste a token address or tap <b>Buy</b> to start trading.`,
    ``,
    `<b>Wallet:</b> <code>${user.publicKey}</code>`,
    `<b>Balance:</b> ${bal} SOL`,
    ``,
    `⚠️ Trading crypto is risky. Only use funds you can afford to lose.`,
  ].join("\n");
}

async function showHome(ctx: Context) {
  const user = getUser(ctx);
  await render(ctx, await homeText(user), mainMenu(user));
}

// ---------- middleware: private chats only ----------
bot.use((ctx, next) => (ctx.chat?.type === "private" ? next() : undefined));

// ---------- /start (with referral payload) ----------
bot.start(async (ctx) => {
  const id = ctx.from.id;
  if (!store.has(id)) {
    const payload = ctx.payload; // e.g. "ref_12345"
    const refId = payload?.startsWith("ref_") ? Number(payload.slice(4)) : undefined;
    const valid = refId && refId !== id && store.has(refId) ? refId : undefined;
    createUser(id, valid);
    if (valid) {
      const referrer = store.get(valid);
      store.update(valid, { referrals: [...referrer.referrals, id] });
    }
  }
  pending.delete(id);
  await showHome(ctx);
});

bot.command("menu", showHome);
bot.command("help", (ctx) => helpScreen(ctx));

// ---------- screens ----------
async function helpScreen(ctx: Context) {
  await render(
    ctx,
    [
      `<b>Help</b>`,
      ``,
      `• <b>Buy</b> – paste a token mint, review the quote, confirm.`,
      `• <b>Fund</b> – deposit SOL to your bot wallet address.`,
      `• <b>Wallet</b> – view address/balance, export your key.`,
      `• <b>Settings</b> – slippage and default buy amount.`,
      `• <b>Refer Friends</b> – share your invite link.`,
      ``,
      `Never share your private key with anyone, including admins.`,
    ].join("\n"),
    backButton
  );
}

// ---------- actions ----------
bot.action("home", async (ctx) => {
  pending.delete(ctx.from!.id);
  await ctx.answerCbQuery();
  await showHome(ctx);
});

bot.action("refresh", async (ctx) => {
  await ctx.answerCbQuery("Refreshed");
  await showHome(ctx);
});

bot.action("noop", (ctx) => ctx.answerCbQuery());
bot.action("help", async (ctx) => {
  await ctx.answerCbQuery();
  await helpScreen(ctx);
});

bot.action("fund", async (ctx) => {
  await ctx.answerCbQuery();
  const user = getUser(ctx);
  await render(
    ctx,
    `<b>Fund your wallet</b>\n\nSend SOL to:\n<code>${user.publicKey}</code>\n\nTap the address to copy. Then press Refresh on the main menu.`,
    backButton
  );
});

bot.action("wallet", async (ctx) => {
  await ctx.answerCbQuery();
  const user = getUser(ctx);
  const bal = await getSolBalance(user.publicKey).catch(() => NaN);
  await render(
    ctx,
    [
      `<b>Wallet: ${user.walletName}</b>`,
      ``,
      `<b>Address:</b> <code>${user.publicKey}</code>`,
      `<b>Balance:</b> ${Number.isNaN(bal) ? "unavailable" : bal.toFixed(4)} SOL`,
      ``,
      `<a href="https://solscan.io/account/${user.publicKey}">View on Solscan</a>`,
    ].join("\n"),
    walletMenu()
  );
});

bot.action("export_key", async (ctx) => {
  await ctx.answerCbQuery();
  const user = getUser(ctx);
  const msg = await ctx.reply(
    `🔑 <b>Private key</b> (auto-deletes in 60s)\n\n<code>${exportSecretBase58(user)}</code>\n\nAnyone with this key controls your funds.`,
    html
  );
  setTimeout(() => ctx.telegram.deleteMessage(msg.chat.id, msg.message_id).catch(() => {}), 60_000);
});

bot.action("settings", async (ctx) => {
  await ctx.answerCbQuery();
  const user = getUser(ctx);
  await render(ctx, `<b>Settings</b>\n\nSlippage and default buy amount.`, settingsMenu(user));
});

bot.action(/^set_slip:(\d+)$/, async (ctx) => {
  const user = getUser(ctx);
  store.update(user.id, { slippageBps: Number(ctx.match[1]) });
  await ctx.answerCbQuery("Slippage updated");
  await render(ctx, `<b>Settings</b>\n\nSlippage and default buy amount.`, settingsMenu(store.get(user.id)));
});

bot.action(/^set_amt:([\d.]+)$/, async (ctx) => {
  const user = getUser(ctx);
  store.update(user.id, { buyAmountSol: Number(ctx.match[1]) });
  await ctx.answerCbQuery("Buy amount updated");
  await render(ctx, `<b>Settings</b>\n\nSlippage and default buy amount.`, settingsMenu(store.get(user.id)));
});

bot.action("refer", async (ctx) => {
  await ctx.answerCbQuery();
  const user = getUser(ctx);
  await render(
    ctx,
    `<b>Refer Friends</b>\n\nYour invite link:\n<code>https://t.me/${config.botUsername}?start=ref_${user.id}</code>\n\nFriends referred: <b>${user.referrals.length}</b>`,
    backButton
  );
});

// Placeholders: wire these up next (see README roadmap)
for (const [action, title] of [
  ["alerts", "Alerts"],
  ["dca", "DCA Orders"],
  ["limit", "Limit Orders"],
] as const) {
  bot.action(action, async (ctx) => {
    await ctx.answerCbQuery();
    await render(ctx, `<b>${title}</b>\n\n🚧 Coming soon.`, backButton);
  });
}

// ---------- buy flow ----------
bot.action("buy", async (ctx) => {
  await ctx.answerCbQuery();
  pending.set(ctx.from!.id, { type: "awaiting_mint" });
  await render(ctx, `<b>Buy</b>\n\nPaste the token mint address you want to buy.`, backButton);
});

async function startBuyFlow(ctx: Context, mint: string) {
  const user = getUser(ctx);
  const lamports = Math.round(user.buyAmountSol * 1e9);
  const balance = await getSolBalance(user.publicKey).catch(() => 0);
  if (balance < user.buyAmountSol + 0.01) {
    return void ctx.reply(
      `❌ Not enough SOL. You need at least ${(user.buyAmountSol + 0.01).toFixed(3)} SOL (buy amount + fees), you have ${balance.toFixed(4)}. Use Fund to deposit.`
    );
  }
  const wait = await ctx.reply("Fetching quote…");
  try {
    const [quote, decimals] = await Promise.all([
      getQuote(mint, lamports, user.slippageBps),
      getMintDecimals(mint),
    ]);
    const out = Number(quote.outAmount) / 10 ** decimals;
    pending.set(user.id, { type: "quote", mint, decimals, quote, expires: Date.now() + 30_000 });
    await ctx.telegram.editMessageText(
      wait.chat.id,
      wait.message_id,
      undefined,
      [
        `<b>Buy quote</b>`,
        ``,
        `<b>Token:</b> <code>${mint}</code>`,
        `<b>Spend:</b> ${user.buyAmountSol} SOL`,
        `<b>Receive (est.):</b> ${out.toLocaleString(undefined, { maximumFractionDigits: 6 })}`,
        `<b>Price impact:</b> ${(Number(quote.priceImpactPct) * 100).toFixed(2)}%`,
        `<b>Slippage:</b> ${user.slippageBps / 100}%`,
        ``,
        `Quote valid for 30 seconds.`,
      ].join("\n"),
      { ...html, ...confirmBuyMenu }
    );
  } catch (e: any) {
    await ctx.telegram.editMessageText(
      wait.chat.id,
      wait.message_id,
      undefined,
      `❌ ${String(e.message ?? e).slice(0, 300)}`,
      backButton
    );
  }
}

bot.action("confirm_buy", async (ctx) => {
  const user = getUser(ctx);
  const state = pending.get(user.id);
  if (state?.type !== "quote" || Date.now() > state.expires) {
    pending.delete(user.id);
    await ctx.answerCbQuery("Quote expired, start again", { show_alert: true });
    return;
  }
  pending.delete(user.id);
  await ctx.answerCbQuery("Sending transaction…");
  await render(ctx, "⏳ Sending transaction…");
  try {
    const tx = await buildSwapTx(state.quote, user.publicKey);
    const sig = await signAndSend(user, tx);
    await render(
      ctx,
      `✅ <b>Buy confirmed</b>\n\n<a href="https://solscan.io/tx/${sig}">View transaction</a>`,
      backButton
    );
  } catch (e: any) {
    await render(ctx, `❌ Transaction failed: ${esc(String(e.message ?? e).slice(0, 300))}`, backButton);
  }
});

// ---------- text input: pasted mint address ----------
bot.on("text", async (ctx) => {
  const text = ctx.message.text.trim();
  if (text.startsWith("/")) return;
  const state = pending.get(ctx.from.id);
  // Allow pasting a mint any time, like BonkBot, not only after pressing Buy
  if (state?.type === "awaiting_mint" || isValidAddress(text)) {
    if (!isValidAddress(text)) return void ctx.reply("That doesn't look like a valid address. Try again.");
    return startBuyFlow(ctx, text);
  }
});

// ---------- errors & launch ----------
bot.catch((err, ctx) => {
  console.error(`Error for update ${ctx.update.update_id}:`, err);
});

bot.telegram
  .setMyCommands([
    { command: "start", description: "Open the main menu" },
    { command: "menu", description: "Show the main menu" },
    { command: "help", description: "How this bot works" },
  ])
  .catch(console.error);

bot.launch().catch((e) => {
  console.error("Failed to launch bot", e);
  process.exit(1);
});
console.log("Bot is running…");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
