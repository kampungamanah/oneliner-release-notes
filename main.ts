import { mkdirSync, writeFileSync } from "node:fs";

// Release note for a bug in real life: the "leaving in five minutes" habit.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 160).
// Flat release-note register, one bug, one fix, punchline last.
const line = "v1.0.4: Fixed crash where saying 'I'm leaving in five minutes' took 47 minutes and one lost shoe.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}
