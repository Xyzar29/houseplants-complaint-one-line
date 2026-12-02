// The Houseplant's Complaint, One Line — a make.fun program entry.
//
// The program writes the plant's single text message to entry.txt in the
// grader's output directory. The grader runs this on Node 22 as uid 65534
// with MAKEFUN_OUTPUT_DIR set to the mounted /output directory, so the
// program only writes inside that directory and never removes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 17 words, 84 bytes: a week without water, told by the plant.
const LINE =
  "You watered the fake plant by the TV twice this week. I watched. From my pot. Dying.";

// Fail loudly instead of writing an entry the gate would refuse: the rules
// cap the text at 20 words and 140 characters, and it must not be blank.
const words = LINE.trim().split(/\s+/).length;
if (words > 20 || LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry line fails the gate: ${words} words, ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
