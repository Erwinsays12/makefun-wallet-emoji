// One Emoji for Your Wallet Today — make.fun entry
//
// The entry is exactly one emoji: a hole. The wallet today is a black
// hole — money goes in and never comes back. It is the funniest and most
// painfully accurate wallet mood in the pool: every trader instantly
// understands an empty hole where their balance used to be.
//
// The program writes that single emoji, and nothing else, to
// /output/entry.txt — no words, no letters, no numbers, no newline.

import { writeFileSync, mkdirSync } from "node:fs";

const EMOJI = "🕳️";

// The gate requires 1–280 characters of non-whitespace UTF-8 text, and the
// judge requires exactly one emoji and nothing else. Guard both: a single
// grapheme cluster, no whitespace, no trailing newline.
const segments = new Intl.Segmenter("en", { granularity: "grapheme" });
const graphemes = [...segments.segment(EMOJI)].map((s) => s.segment);
if (graphemes.length !== 1 || /\s/.test(EMOJI)) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
