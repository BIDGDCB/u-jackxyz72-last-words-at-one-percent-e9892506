// Last Words at One Percent — one line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I carried you through a thousand lunch photos, and you repay me by leaving the charger in the other room. Goodbye.";

// The joke, in the battery's own voice: loyal service (a thousand lunch
// photos) repaid with betrayal (the charger left in the other room), and a
// petty one-word sign-off. Specific about the charger, short enough that a
// dying battery could plausibly have said it.
// Guard the gate before writing: one line, at most 200 characters.
if (ENTRY.length === 0 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
