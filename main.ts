import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Three percent left. You ignored three chargers, then used me as a flashlight to find one in your own bag.";

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
  } catch {
    // The other destination may still be writable; printing is the fallback.
  }
}

console.log(entry);
