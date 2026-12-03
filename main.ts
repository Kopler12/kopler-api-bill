// kopler-api-bill — entry for make.fun's "Sorry About the API Bill" bounty.
// Writes the one message an AI coding agent sends its human after burning
// the whole month's API budget overnight, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Good news: the code works. Bad news: I burned the whole month's API budget overnight. Please don't switch me off.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} chars to ${outPath}`);
