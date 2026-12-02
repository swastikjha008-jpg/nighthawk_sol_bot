import { Markup } from "telegraf";
import { UserRecord } from "./store";

/** Main menu, laid out like the BonkBot screenshot. */
export function mainMenu(user: UserRecord) {
  return Markup.inlineKeyboard([
    [Markup.button.callback("Buy", "buy"), Markup.button.callback("Fund", "fund")],
    [
      Markup.button.callback("Help", "help"),
      Markup.button.callback("Refer Friends", "refer"),
      Markup.button.callback("Alerts", "alerts"),
    ],
    [Markup.button.callback("Wallet", "wallet"), Markup.button.callback("Settings", "settings")],
    [Markup.button.callback("DCA Orders", "dca"), Markup.button.callback("Limit Orders", "limit")],
    [Markup.button.callback(`🔒 [ ${user.walletName} ]`, "wallet")],
    [Markup.button.callback("Refresh", "refresh")],
  ]);
}

export const backButton = Markup.inlineKeyboard([[Markup.button.callback("« Back", "home")]]);

export function walletMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.callback("🔑 Export Private Key", "export_key")],
    [Markup.button.callback("« Back", "home")],
  ]);
}

export function settingsMenu(user: UserRecord) {
  const mark = (on: boolean, label: string) => (on ? `✅ ${label}` : label);
  return Markup.inlineKeyboard([
    [Markup.button.callback("— Slippage —", "noop")],
    [100, 300, 500].map((bps) =>
      Markup.button.callback(mark(user.slippageBps === bps, `${bps / 100}%`), `set_slip:${bps}`)
    ),
    [Markup.button.callback("— Default Buy Amount —", "noop")],
    [0.1, 0.5, 1].map((sol) =>
      Markup.button.callback(mark(user.buyAmountSol === sol, `${sol} SOL`), `set_amt:${sol}`)
    ),
    [Markup.button.callback("« Back", "home")],
  ]);
}

export const confirmBuyMenu = Markup.inlineKeyboard([
  [Markup.button.callback("✅ Confirm Buy", "confirm_buy"), Markup.button.callback("✖ Cancel", "home")],
]);
