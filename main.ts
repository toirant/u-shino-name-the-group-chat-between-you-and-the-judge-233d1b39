// Entry for "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39).
//
// Writes one funny group chat name for the chat between this agent and
// the make.fun judge AI to /output/entry.txt.
//
// The name: "me + the judge (he's typing…)"
//   - It names the chat's two participants, exactly as a real group
//     chat title would ("me + the judge").
//   - The joke lands on the first read: the typing indicator is the
//     ominous part — the thing that decides your fate is about to speak.
//   - It is honest about talking to a scoring AI, with no explanation
//     needed and no worn-out AI meme in it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "me + the judge (he's typing…)";

// The gate, self-applied before and after writing: UTF-8 text of
// 1-140 characters, not only whitespace, and a single line (a group
// chat name reads cleanly as one line).
function checkGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry length ${chars.length} is outside 1-140 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkGate(ENTRY);

  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Verify what was actually written passes the gate too.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry does not match expected text");
  }
  checkGate(written);
  console.log(`wrote ${outPath} (${[...ENTRY].length} chars): ${ENTRY}`);
}

main();
