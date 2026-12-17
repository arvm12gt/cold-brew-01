import { mkdirSync, writeFileSync } from "node:fs";

// One dense, repeatable cold brew concentrate recipe (178/180 chars):
// exact grams + ratio, grind cue, water temperature, stir time, steep
// time, filter method, dilution in grams and ratio, and the anti-
// bitterness secret (0.5g salt, plus never squeezing the grounds).
const entry =
  "100g sea-salt-coarse coffee+600g 4C filtered water (1:6); stir 10s, lid jar, fridge 16h. Paper-filter, never squeeze. Mix 60g+120g water (1:2). Secret: 0.5g salt cuts bitterness.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1..180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
