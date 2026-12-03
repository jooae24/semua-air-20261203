// semua-air-20261203: validates the one-line answer (Bahasa Indonesia) and
// writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-140 Unicode code points, one line, UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const ENTRY =
  "Tidak — air hujan jatuh dari langit, air mata jatuh karena tagihan PLN; sama-sama basah, tapi yang satu bikin adem, yang satu bikin nangis.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands a one-line answer to whether all water is the same, and why.
if (!/Tidak/i.test(ENTRY)) {
  throw new Error("entry must answer whether all water is the same");
}
if (!/kenapa|karena|itu tiga|berbeda/i.test(ENTRY)) {
  throw new Error("entry must give a reason");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
