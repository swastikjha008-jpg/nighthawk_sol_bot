// Jupiter Swap API (Solana mainnet only). Docs: https://dev.jup.ag
const BASE = "https://lite-api.jup.ag/swap/v1";

export const SOL_MINT = "So11111111111111111111111111111111111111112";

export interface JupQuote {
  inAmount: string;
  outAmount: string;
  priceImpactPct: string;
  slippageBps: number;
  [k: string]: unknown;
}

export async function getQuote(
  outputMint: string,
  lamports: number,
  slippageBps: number
): Promise<JupQuote> {
  const url = new URL(`${BASE}/quote`);
  url.searchParams.set("inputMint", SOL_MINT);
  url.searchParams.set("outputMint", outputMint);
  url.searchParams.set("amount", String(lamports));
  url.searchParams.set("slippageBps", String(slippageBps));

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Quote failed: ${await res.text()}`);
  return (await res.json()) as JupQuote;
}

export async function buildSwapTx(quote: JupQuote, userPublicKey: string): Promise<string> {
  const res = await fetch(`${BASE}/swap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      quoteResponse: quote,
      userPublicKey,
      dynamicComputeUnitLimit: true,
      prioritizationFeeLamports: "auto",
    }),
  });
  if (!res.ok) throw new Error(`Swap build failed: ${await res.text()}`);
  const json = (await res.json()) as { swapTransaction: string };
  return json.swapTransaction;
}
