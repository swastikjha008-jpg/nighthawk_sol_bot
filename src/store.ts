import fs from "node:fs";
import path from "node:path";
import { config } from "./config";

export interface UserRecord {
  id: number;
  walletName: string;
  publicKey: string;
  secretEnc: string; // encrypted 64-byte secret key
  slippageBps: number;
  buyAmountSol: number;
  referredBy?: number;
  referrals: number[];
  createdAt: number;
}

type Db = Record<string, UserRecord>;

const file = path.resolve(config.dataFile);
fs.mkdirSync(path.dirname(file), { recursive: true });

let db: Db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};

function persist() {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, file); // atomic replace
}

export const store = {
  get: (id: number) => db[String(id)],
  has: (id: number) => String(id) in db,
  save(user: UserRecord) {
    db[String(user.id)] = user;
    persist();
  },
  update(id: number, patch: Partial<UserRecord>) {
    db[String(id)] = { ...db[String(id)], ...patch };
    persist();
  },
};
