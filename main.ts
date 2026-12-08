// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry.
// My angle: a committed squeeze call — negative funding forces short
// covering into ETF bids — with an exact hourly-close invalidation.
// Writes one original call (1-400 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `BTC squeezes 2.4% higher tomorrow toward $94,800 as negative funding forces shorts to cover while spot-ETF bids absorb every dip; the call is dead on an hourly close below $91,400.`;

// Local gate check before writing: the rules want text of
// 1-400 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 400) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-400`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// A sharp call commits to a target and names where it dies.
for (const required of ["$94,800", "negative funding", "$91,400"]) {
  if (!LINE.includes(required)) throw new Error(`call is missing ${required}`);
}
console.log("Call check passed: target, catalyst, invalidation present.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: direction, catalyst, invalidation, inside the 400-char gate.
