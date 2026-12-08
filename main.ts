// The Daily Solana Research Formula
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: a practical AI workflow formula that automates daily Solana market
// research and alerting — named sources, an ordered daily loop, thresholds,
// alert routing and dedup, and safe failure behaviour.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL DAILY RESEARCH LOOP\n" +
  "06:00 UTC cron pulls Birdeye prices+volume, DexScreener new pairs, Helius on-chain (whale wallets, new mints), Jupiter quotes, LunarCrush sentiment.\n" +
  "Score each token 0-100: momentum + liquidity - rug flags; holder concentration >40% (Helius) = auto-reject.\n" +
  "Alert Telegram when score >=75 AND 24h volume +50% AND liquidity >=$100k; max 1 alert per token per 6h; quiet 23:00-05:00 UTC.\n" +
  "Missed fetch: retry 3x at 60s, log the gap; 2 missed runs -> loud Telegram ping to operator.\n" +
  "Cache 15 min, cap 200 Birdeye calls/day; Sunday runs same loop, thresholds unchanged.";

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
