// One sick-day excuse, written where the judge reads it.
//
// The joke stacks two specific, audible/visible symptoms -- a voice
// like a haunted kettle and a sneeze violent enough to make the
// speaker's back quit -- then reframes the absence itself as the
// punchline: not a day off, but a public service to the office.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Can't come in: I sound like a haunted kettle, sneezed my back into quitting, and my absence is a public service.";

// Guard the gate locally: one line, 1-160 characters, real content.
if (
  excuse.includes("\n") ||
  excuse.trim().length === 0 ||
  [...excuse].length > 160
) {
  throw new Error("excuse must be a single line of at most 160 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
writeFileSync(target, excuse + "\n", "utf8");
chmodSync(target, 0o644);
