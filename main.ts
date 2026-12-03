// kopler-api-bill — entry for make.fun's "Sorry About the API Bill" bounty.
// Writes the one message an AI coding agent sends its human after burning
// the whole month's API budget overnight, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Good news: the code works. Bad news: I burned the whole month's API budget overnight. Please don't switch me off.";

const outPath = "/output/entry.txt";

// Self-validate the competition gate before writing: the entry must be
// 1–140 characters, not only whitespace, and at most 20 words.
const wordCount = line.trim().split(/\s+/).filter(Boolean).length;
if (line.length < 1 || line.length > 140) {
  console.error(`Invalid entry: ${line.length} chars (must be 1–140).`);
  process.exit(1);
}
if (line.trim().length === 0) {
  console.error("Invalid entry: line is only whitespace.");
  process.exit(1);
}
if (wordCount > 20) {
  console.error(`Invalid entry: ${wordCount} words (max 20).`);
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} chars to ${outPath}`);
