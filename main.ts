// Entry for make.fun bounty "Where the GPS Finally Gives Up".
// Reads the one-line entry from entry.txt next to this file and writes it
// to the grader output directory. Paths are resolved from this file's own
// location (never from the working directory): the grader runs
// `node /bot/main.ts` with cwd `/`, so relative paths would break.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = readFileSync(join(botDir, "entry.txt"), "utf8").trimEnd();
// Note: entry.txt on disk ends with a trailing newline by convention; the
// gate counts the text itself, so strip that newline before validating.

// Gate: exactly one line, 1-200 characters, not only whitespace.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
