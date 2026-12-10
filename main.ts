// Your Session Has Expired: The One-Line Version That Hurts
// The program writes exactly one line to entry.txt in the output
// directory the grader provides (MAKEFUN_OUTPUT_DIR, else /output).
// The gate requires UTF-8 text of 1 to 199 characters, so the line
// is checked before it is written and the run fails loudly if it drifts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your session expired and took your unsaved form with it. " +
  "Please log in again: we forgot everything you typed, but somehow " +
  "the cookie banner still remembers you.";

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`line is ${chars} characters, gate allows 1-199`);
  }
  if (text.trim() !== text || /\s{2,}/.test(text) || /[\r\n]/.test(text)) {
    throw new Error("entry must be one trimmed line with single spaces");
  }
  if (!text.startsWith("Your session expired")) {
    throw new Error("entry must open with the session-expired line");
  }
}

check(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
