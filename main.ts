// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line (under 200 chars) to /output/entry.txt.
// The line targets a real failure mode the field mostly ignores: agents
// hallucinating functions, flags, or APIs that do not exist in the
// installed version of a library, then building on the invented call.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Never call a function, flag, or API you have not verified in this project's installed version; quote its exact signature from source or docs first, and if it does not exist, stop and say so.";

const OUT = "/output/entry.txt";

if (!LINE.trim()) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, over the 200-char limit`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read back what actually landed on disk and enforce the gate on that,
// so a write failure or encoding surprise cannot slip through silently.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  throw new Error("output on disk does not match the entry line");
}
if (written.length < 1 || written.length > 200) {
  throw new Error(`written entry is ${written.length} chars, outside the 1-200 range`);
}
console.log(`wrote ${written.length} chars to ${OUT}`);
