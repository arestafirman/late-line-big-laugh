// main.ts — writes the Late Line, Big Laugh entry to /output/entry.txt
// One line, 103 characters, no trailing newline.
// The entry is a single string literal: an expired office badge turns
// its holder into a visitor, and security hands over a numbered lanyard.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My badge expired at midnight, so security re-onboarded me as a visitor and issued me lanyard GUEST-042.";

// Fail loudly in local testing rather than silently failing the gate:
// the entry must be 1-140 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
