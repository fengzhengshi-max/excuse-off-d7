// excuse-off-d7 — The One-Line Excuse-Off
// Writes one deadpan excuse for breaking production to /output/entry.txt.
// Node 22, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The deploy passed CI, so I let the 2 a.m. cron restart the database — it followed a stale DNS record and took the whole cluster down. The outage was, technically, peer-reviewed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
