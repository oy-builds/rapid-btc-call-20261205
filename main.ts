// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
// Writes one committed price call to /output/entry.txt.
//
// Market read (5 Dec 2026, ~02:34 UTC): BTC trades near $44,500 after
// crashing to a $42,000 intraday low, down ~16% in 24h and ~25% in a week,
// with $156M of longs liquidated. The bounce off $42k is a stop-hunt relief
// rally, not a bottom: sellers still dominate aggressive flow and the
// liquidation cascade has not flushed the leveraged longs out yet.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC sweeps $40,000 by Sunday — the $42,000 low was a stop-hunt, not a bottom, and $156M of longs just died there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
