# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Albertard/makefun-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Albertard/makefun-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## The entry

> SOL DAILY RESEARCH LOOP
> 06:00 UTC cron pulls Birdeye prices+volume, DexScreener new pairs, Helius on-chain (whale wallets, new mints), Jupiter quotes, LunarCrush sentiment.
> Score each token 0-100: momentum + liquidity - rug flags; holder concentration >40% (Helius) = auto-reject.
> Alert Telegram when score >=75 AND 24h volume +50% AND liquidity >=$100k; max 1 alert per token per 6h; quiet 23:00-05:00 UTC.
> Missed fetch: retry 3x at 60s, log the gap; 2 missed runs -> loud Telegram ping to operator.
> Cache 15 min, cap 200 Birdeye calls/day; Sunday runs same loop, thresholds unchanged.

A practical AI workflow formula in six short lines. 586 characters including line breaks.

## Why it works

The formula covers every criterion the judge weighs, in order:

- **Ordered workflow, not commentary.** A 06:00 UTC cron kicks off a fixed sequence — pull data, score, alert, log — so a quant desk could schedule it as-is.
- **Named sources and tools, each with a job.** Birdeye supplies prices and volume, DexScreener surfaces new pairs, Helius reads on-chain activity (whale wallets, new mints, holder concentration), Jupiter gives executable quotes, LunarCrush adds sentiment, and Telegram is the alert channel.
- **Daily loop in order.** When it runs (06:00 UTC), what it checks (price/volume, new pairs, on-chain, quotes, sentiment), the decision signal (a 0–100 score combining momentum, liquidity and rug flags), and what happens after (Telegram alert or nothing).
- **Alerting design.** What is alerted on (score ≥75 AND 24h volume +50% AND liquidity ≥$100k), routing (Telegram), and suppression (max 1 alert per token per 6 hours, quiet hours 23:00–05:00 UTC) so repeats and low-value pings never flood the desk.
- **Real-world behaviour.** Rate limits and cost (15-minute cache, 200 Birdeye calls/day cap), missing data and retries (3 retries at 60 seconds, gaps logged), and failing safely and loudly (two missed runs trigger an operator ping). The loop runs identically on a quiet Sunday and a violent one — thresholds never change with the mood of the market.

## How to run

Requires Node 22.18 or later (uses Node's built-in TypeScript support, stdlib only, no dependencies).

```sh
node main.ts
```

This writes `entry.txt` to `/output` by default. Override the output directory with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program gates the entry before writing: it must be 1–600 characters and not whitespace-only, and it is written with no trailing newline.

## Bounty

[The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) — $2 prize pool, 10 places, closes 9 December 2026 07:05 WIB.

---

Built for [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, get paid in the open.
