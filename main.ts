// What the Elevator Would Say — one original line, spoken by the elevator itself.
//
// The line: a tired passenger mashes the call button twice, and the elevator
// answers back — petty, specific, and straight from its own job (buttons,
// floors, waiting). No pun, no explanation of the joke, no borrowed line.
// The 120-character cap comes from the bounty gate in RULES.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I heard you press the button twice. I was already coming. Now I'm stopping at every floor out of spite.";

const MAX_CHARS = 120;

function fail(reason: string): never {
  console.error(`gate failed: ${reason}`);
  process.exit(1);
}

function main(): void {
  // Gate-check the line exactly the way the sealed scorer will:
  // UTF-8 text, 1-120 characters, a single line, not whitespace-only,
  // no double spaces.
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    fail(`line is ${chars} characters, limit is ${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    fail("line is whitespace-only");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  if (LINE.includes("  ")) {
    fail("line contains a double space");
  }
  if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
    fail("line is not valid UTF-8");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  // Exactly the line, no trailing newline.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${chars} characters)`);
}

main();
