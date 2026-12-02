import { mkdirSync, writeFileSync } from "node:fs";

// Release note for a bug in real life: the "leaving in five minutes" habit.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 160).
// Flat release-note register, one bug, one fix, punchline last.

// The kit gate: an entry must be 1-160 characters, no trailing newline.
const MIN_LEN = 1;
const MAX_LEN = 160;

const version = "v1.0.4";
const fix = "Fixed crash where saying 'I'm leaving in five minutes' took 47 minutes and one lost shoe.";

// Assemble the line first, then validate it before anything is written,
// so a too-long (or empty) entry fails loudly instead of shipping silently.
const line = `${version}: ${fix}`;
if (line.length < MIN_LEN || line.length > MAX_LEN) {
  throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${line.length}`);
}
if (line.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

let written = false;
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
    written = true;
  } catch {}
}
if (!written) {
  throw new Error("could not write entry.txt to any output dir");
}
