import { mkdirSync, writeFileSync } from "node:fs";

// Forecast for the Bitcoin close on Dec 6, 2026 (the day after entries close).
// Grounded in Dec 3, 2026 market reality: BTC crashed ~12% to $52,000 on
// panic over US post-quantum cryptography warnings, from a Dec 2 close of
// $58,935. The warning is a slow structural issue, not a protocol break,
// so the panic flush should partially retrace once $52k support holds.
const ENTRY =
  "Bitcoin closes Dec 6 at $55,800. Today's 12% plunge to $52,000 was panic over post-quantum warnings, not a protocol break; $52k held, so a relief bounce toward $56k follows. Wrong if $52k breaks.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
