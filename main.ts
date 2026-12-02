// One-Line Slogan for make.fun — Best Line Wins $2
// Entry program (Node 22, standard library only).
// Writes the chosen slogan to $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "One line. One game. Paid in USDC. That's make.fun.";

// The gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and one line. Fail loudly here instead of shipping
// an entry the sealed scorer would refuse.
const MAX_CHARS = 140;

function main(): void {
  const chars = [...SLOGAN].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`slogan is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (!SLOGAN.trim()) {
    throw new Error("slogan must not be only whitespace");
  }
  if (SLOGAN.includes("\n") || SLOGAN.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
