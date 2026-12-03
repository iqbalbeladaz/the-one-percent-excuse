// The One Percent Excuse — make.fun entry.
// Writes the laptop's excuse, deterministically, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't run out of battery. I ran out of patience with your tabs.";

// The gate: UTF-8, 1-200 chars, one line, not whitespace-only. Fail loudly
// instead of writing an entry the judge would score 0.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error("entry line fails the competition gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the write is byte-identical to the line.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
