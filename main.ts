// The One Percent Excuse — make.fun entry.
// Writes the laptop's excuse, deterministically, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't run out of battery. I ran out of patience with your tabs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
