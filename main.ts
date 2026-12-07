// Christmas Day Bitcoin Call — entry program.
// Writes one fixed, researched forecast (<=800 chars) to /output/entry.txt.
// Deterministic: no network, no randomness, no file reads. Pure ASCII text.
import { mkdirSync, writeFileSync } from "node:fs";

// Researched 7 Dec 2026: BTC ~$47,000 (CoinGecko $47,089; Binance $47,094.75).
// Weekend low $40,953 (lowest since Jan 2024, AI-encryption fears, Reuters);
// 6 Dec close $47,201 (+9.6% on the day). US spot ETFs: record $4.18B outflow
// over 10 sessions to 1 Dec; Dec MTD -$1.38B in 4 days incl. -$715.6M on 3 Dec;
// 2 Dec +$190.2M inflow ended the streak. BTC rose the week after 7 of the
// last 10 long outflow streaks (Bitfinex).
const ENTRY =
  "Bitcoin trades near $47,000 on 7 Dec after a violent round trip: " +
  "it fell to $40,953 over the weekend, its low since January 2024, " +
  "on fears AI advances threaten encryption, then rebounded 15% in two " +
  "days to a 6 Dec close of $47,201. The damage underneath is real. " +
  "US spot ETFs lost a record $4.18B over ten sessions to 1 Dec, and " +
  "December added $1.38B of outflows in 4 days, including $715.6M " +
  "on 3 Dec. But the tide is turning: 2 Dec brought a " +
  "$190.2M inflow, and Bitcoin has risen in the week after seven of " +
  "the last ten long outflow streaks. Into Christmas, thin holiday " +
  "liquidity cuts both ways and the encryption fear is unresolved. " +
  "Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence " +
  "55%. Wrong if: a daily close below $43,000, or one day's ETF " +
  "outflow above $500M next week.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 800) {
  console.error(`entry is ${ENTRY.length} chars, must be 1-800`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
