// excuse-off-d7 — The One-Line Excuse-Off
// Writes one deadpan excuse for breaking production to /output/entry.txt.
// Node 22, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The deploy passed CI, so I let the 2 a.m. cron restart the database on a stale DNS record. The cluster went down, but the outage was technically peer-reviewed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
