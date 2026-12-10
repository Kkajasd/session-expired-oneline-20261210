// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry
// (program/v1, Node 22, stdlib only).
//
// Writes a single line to /output/entry.txt: the 'your session has expired,
// please log in again' notice, rewritten as funny and as painful as possible.
// The line is a fixed string baked into the program; nothing is read from the
// network, the environment, or any file outside this repository. The gate
// allows 1–199 characters; this line is 108, a single line with no trailing
// newline. The joke lands on its final words: the setup is the dull notice
// itself, and the punchline is that the unsaved work has already moved on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your session has expired. Please log in again \u2014 your unsaved work just left you for someone who clicks Save.";

const outPath = "/output/entry.txt";

// Never delete /output: the grader mounts it as a bind mount. Create it
// only when it is missing, then overwrite the entry file in place.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
