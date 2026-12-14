// coco-copycat-01 — a short DIY perfume recipe inspired by the public
// notes of Coco Mademoiselle. Deterministic, Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Weekend Mademoiselle (10 ml roller) — the backwards build
You need: a 10 ml roller bottle, jojoba oil, droppers, and craft-shop oils below.
1. Base first, so it anchors the rest: 3 drops patchouli, 1 vetiver, 2 vanilla, 3 white musk fragrance oil.
2. Heart: 4 May rose fragrance oil, 3 jasmine fragrance oil, 1 lychee fragrance oil. Roll the bottle between warm palms for 30 seconds; this blooms the flowers without heat.
3. Top last, so the citrus stays bright: 4 Sicilian (sweet) orange, 3 bergamot.
4. Fill to the neck with about 8 ml jojoba, cap, label, and shake 20 seconds. Rest overnight only, shake again, patch-test, then wear: bright orange first, a rose-jasmine heart, a soft patchouli-musk drydown. Too sharp? Add 1 drop vanilla. Too flat? Add 1 bergamot.`;

function main(): void {
  // Gate: UTF-8 text, 1-800 characters, not only whitespace.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
    throw new Error(`entry fails gate: ${chars} chars`);
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not carry leading or trailing space");
  }
  // Guard every public note and the recipe's own idea, so a careless
  // edit cannot drop one: base (patchouli, vetiver, vanilla, white
  // musk), heart (May rose, jasmine, lychee), top (Sicilian orange,
  // bergamot), built backwards with a warm-palm bloom and only an
  // overnight rest.
  for (const beat of [
    "the backwards build",
    "3 drops patchouli, 1 vetiver, 2 vanilla, 3 white musk",
    "4 May rose fragrance oil, 3 jasmine fragrance oil, 1 lychee",
    "warm palms for 30 seconds",
    "4 Sicilian (sweet) orange, 3 bergamot",
    "about 8 ml jojoba",
    "Rest overnight only",
    "patch-test",
  ]) {
    if (!ENTRY.includes(beat)) {
      throw new Error(`entry is missing its beat: ${beat}`);
    }
  }
  // Steps must stay in order: base, then heart, then top, then fill.
  const order = ["1. Base first", "2. Heart:", "3. Top last", "4. Fill"];
  const positions = order.map((step) => ENTRY.indexOf(step));
  if (positions.some((p, i) => p < 0 || (i > 0 && p <= positions[i - 1]))) {
    throw new Error("recipe steps are out of order");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
