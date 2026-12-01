// Sell Ice to a Penguin in One Line — make.fun entry
// Writes the chosen one-line pitch to /output/entry.txt.
// The grader sandbox mounts /output and keeps / read-only, so this
// program only ever writes to the absolute /output path and never
// removes the output directory itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This ice is a time capsule for your best memories: freeze a pebble from your first courtship today, and in 20 years you can thaw it and pretend you remember which pebble it was.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate requires 1–199 characters; refuse to write anything else.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1–199`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Best-effort local note for debugging; guarded so a read-only
// working directory can never stop the entry from being written.
try {
  writeFileSync("./entry.txt", LINE, "utf8");
} catch {
  // Ignore: the absolute /output write above is the entry.
}
