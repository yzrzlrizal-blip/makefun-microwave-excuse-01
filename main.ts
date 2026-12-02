// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// One line, at most 280 characters: the excuse the microwave offers when
// the food comes out cold but the plate has been turning the whole time.
// The program writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt), with no trailing newline, so the
// sealed gate reads exactly the line and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The plate turned for three minutes, the light stayed on, the beep was confident, and the soup came out cold — I did everything except the one thing on my job description.";

function main(): void {
  // Gate: UTF-8 text, 1 to 280 characters, a single line, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry is ${chars.length} characters, must be 1-280`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  console.log(LINE);
}

main();
