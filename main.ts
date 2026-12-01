import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse for skipping the gym today.
// A real person's reason, one specific vivid detail, payoff at the end.
const entry =
  "Can't make the gym today, my legs are still sore from yesterday's heroic single-trip grocery haul up three flights of stairs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
