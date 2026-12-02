import { mkdirSync, writeFileSync } from "node:fs";
// One-star review of Planet Earth, written as a rental complaint: lovely views, but the landlord
// never replies, the heating is stuck on high (a warming climate), and the basement keeps flooding
// (rising seas) — three concrete planetary flaws packed into one tenant's grumble.
const LINE = "One star. Lovely views, but the landlord never replies, the heating is stuck on high, and the basement keeps flooding.";
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) { throw new Error(`Entry must be 1-159 non-blank characters, got ${LINE.length}`); }
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
