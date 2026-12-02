import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  VersionedTransaction,
} from "@solana/web3.js";
import bs58 from "bs58";
import { config } from "./config";
import { decrypt, encrypt } from "./crypto";
import { store, UserRecord } from "./store";

export const connection = new Connection(config.rpcUrl, "confirmed");

const WALLET_NAMES = ["nighthawk", "falcon", "viper", "raven", "lynx", "cobra", "orca"];

export function createUser(id: number, referredBy?: number): UserRecord {
  const kp = Keypair.generate();
  const user: UserRecord = {
    id,
    walletName: WALLET_NAMES[Math.floor(Math.random() * WALLET_NAMES.length)],
    publicKey: kp.publicKey.toBase58(),
    secretEnc: encrypt(kp.secretKey),
    slippageBps: 100,
    buyAmountSol: 0.1,
    referredBy,
    referrals: [],
    createdAt: Date.now(),
  };
  store.save(user);
  return user;
}

export function loadKeypair(user: UserRecord): Keypair {
  return Keypair.fromSecretKey(decrypt(user.secretEnc));
}

export function exportSecretBase58(user: UserRecord): string {
  return bs58.encode(decrypt(user.secretEnc));
}

export async function getSolBalance(publicKey: string): Promise<number> {
  const lamports = await connection.getBalance(new PublicKey(publicKey));
  return lamports / LAMPORTS_PER_SOL;
}

export async function getMintDecimals(mint: string): Promise<number> {
  const info = await connection.getParsedAccountInfo(new PublicKey(mint));
  const data = info.value?.data;
  if (!data || !("parsed" in data) || data.parsed?.type !== "mint") {
    throw new Error("Not a valid SPL token mint");
  }
  return data.parsed.info.decimals as number;
}

export function isValidAddress(s: string): boolean {
  try {
    new PublicKey(s);
    return s.length >= 32;
  } catch {
    return false;
  }
}

/** Signs and sends a base64 versioned tx (e.g. from Jupiter). Returns signature. */
export async function signAndSend(user: UserRecord, txBase64: string): Promise<string> {
  const tx = VersionedTransaction.deserialize(Buffer.from(txBase64, "base64"));
  tx.sign([loadKeypair(user)]);
  const sig = await connection.sendRawTransaction(tx.serialize(), {
    skipPreflight: false,
    maxRetries: 3,
  });
  const res = await connection.confirmTransaction(sig, "confirmed");
  if (res.value.err) {
    throw new Error(`Transaction failed on-chain: ${JSON.stringify(res.value.err)}`);
  }
  return sig;
}
