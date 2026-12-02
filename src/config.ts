import "dotenv/config";

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

const encryptionKey = required("ENCRYPTION_KEY");
if (!/^[0-9a-fA-F]{64}$/.test(encryptionKey)) {
  throw new Error("ENCRYPTION_KEY must be 64 hex characters (32 bytes)");
}

export const config = {
  botToken: required("BOT_TOKEN"),
  botUsername: process.env.BOT_USERNAME ?? "your_bot",
  rpcUrl: process.env.SOLANA_RPC_URL ?? "https://api.mainnet-beta.solana.com",
  encryptionKey,
  dataFile: process.env.DATA_FILE ?? "./data/users.json",
};
