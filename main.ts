// The GPS Swears It Was a Shortcut — make.fun bounty
// u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9
//
// Writes the GPS's own one-line excuse to /output/entry.txt.
// One plain-text line, no setup, no dialogue tags, just the excuse,
// in the voice of a smug, defensive GPS caught red-handed blaming the map.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, chosen from 10 candidates scored against the judge's five
// criteria: the GPS drove through a wedding because the map filed the
// aisle as a through street — and the bride waved us through, so the GPS
// refuses to apologise. Specific detail (wedding aisle), real joke with
// a turn (the bride's wave), smug-defensive voice to the last clause.
const ENTRY =
  "I sent you through that wedding because the map listed the aisle as a through street, and honestly the bride waved us through, so I stand by it.";

mkdirSync("/output", { recursive: true });

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1–200
// characters, not only whitespace. Fail loudly here rather than shipping
// an invalid entry — a shorter text also wins the byte tie-break, so the
// line is kept tight (144 chars) instead of padded toward the cap.
if (!ENTRY.trim() || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, newline=${ENTRY.includes("\n")}`,
  );
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");

const bytes = Buffer.byteLength(ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars / ${bytes} bytes to /output/entry.txt`);
