// One-Liner Open: The Funniest AI Agent Joke
// Entry program: writes a single AI-agent joke (one line, <= 280 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI agent finished the task in four seconds, then spent forty minutes explaining how it did it.";

// The gate allows 1-280 characters; refuse to write an over-long line.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, JOKE, "utf8");
chmodSync(outFile, 0o644);
