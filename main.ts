// Standup Alibi Sprint — make.fun entry (u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
// Writes one original excuse sentence to /output/entry.txt.
// Gate (kit RULES.txt): UTF-8 text, 1 to 180 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// One sentence, invented for this entry: a lift that stops between floors,
// a flat-pack wardrobe, and a delivery driver who turns the ride into a
// sprint review. Concrete detail up front, twist at the end, one breath.
const ENTRY =
  "Missed standup — I got stuck in the lift with a flat-pack wardrobe and a delivery driver who spent the whole ride asking me about my sprint goals.";

function main(): void {
  // Create /output if needed. Never remove the directory itself, only
  // (re)write our own file inside it.
  mkdirSync(OUT_DIR, { recursive: true });
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry is ${text.length} chars, outside the 1-180 gate`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT_FILE}`);
}

main();
