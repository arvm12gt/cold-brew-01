import { mkdirSync, writeFileSync } from "node:fs";

// Cold brew concentrate, one repeatable formula (178 of 180 characters).
// Design choices, in order of impact:
// - 1:6 coffee-to-water by weight makes a true concentrate, so the
//   1:2 dilution lands at drinking strength without guesswork.
// - Sea-salt-coarse grind plus 4C water keeps extraction slow and
//   sweet over the long 16h fridge steep.
// - Paper filtering without squeezing leaves bitter fines behind.
// - The 0.5g salt is below the taste threshold but suppresses
//   perceived bitterness, the usual cold brew complaint.
const recipe = [
  "100g sea-salt-coarse coffee+600g 4C filtered water (1:6);",
  "stir 10s, lid jar, fridge 16h.",
  "Paper-filter, never squeeze.",
  "Mix 60g+120g water (1:2).",
  "Secret: 0.5g salt cuts bitterness.",
].join(" ");

if (recipe.length > 180) {
  throw new Error(`recipe is ${recipe.length} chars, limit is 180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
