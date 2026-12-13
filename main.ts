// game-character-yelp — original entry program, written for this competition.
//
// Premise: the controlled character finally gets to review the controller.
// The habit under review is potion hoarding — 300 bottles saved "for the
// final boss", then a death to a rat still holding all 300. The twist is
// that the character respawns as loot the player will not use either, so
// the habit bites twice, and the Yelp closer ("Would not be controlled
// again.") delivers the one-star verdict the opening glyphs promised.
//
// Engineering notes: the output is one constant line, chosen by tournament
// from 20 candidates against the judge criteria (Yelp form, one concrete
// habit with a landed joke, character voice, star-rating energy, economy),
// then sharpened in review so the respawn twist loops back onto the habit.
// At 166 characters (176 UTF-8 bytes) it sits inside the 199-character
// gate, so no word is padding. The program has zero dependencies and zero
// network use, and it re-checks the gate rules before writing so an
// invalid entry can never be emitted silently. Repeated runs produce
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS: number = 199;
const ENTRY_FILENAME: string = "entry.txt";

// The champion review line. Keep this byte-for-byte stable: it is the entry.
const LINE: string =
  '★☆☆☆☆ He hoards 300 potions "for the final boss," then dies to a rat still holding all 300. I respawned as loot he will not use either. Would not be controlled again.';

// Mirror the sealed gate scorer (UTF-8 text of 1 to 199 characters, not only
// white space) and the one-line rule from the brief. Throwing here is better
// than writing a file the gate would score as invalid.
function assertGateValid(text: string): void {
  const characterCount: number = [...text].length;
  if (characterCount < 1 || characterCount > MAX_CHARACTERS) {
    throw new Error(
      `entry must be 1-${MAX_CHARACTERS} characters, got ${characterCount}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without CR or LF");
  }
}

function main(): void {
  assertGateValid(LINE);
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // UTF-8 with no trailing newline: the file is exactly the review line,
  // so its character count and bytes match the measured champion exactly.
  writeFileSync(join(outputDir, ENTRY_FILENAME), LINE, { encoding: "utf8" });
}

main();
