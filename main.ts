import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fifth snooze: I negotiated with 6:40 like a landlord, lost, and now my toothbrush is judging me from the sink.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
} catch {
  // Local output/entry.txt is the canonical artifact.
}

console.log(line.length);
