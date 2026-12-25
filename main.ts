// Candidate pool: 9 deadpan everyday-2030 predictions (A-I above).
// Scored pairwise on specificity, twist, numbers, scene, memorability, voice.
// Ranked order: A > B > C > G > E > I > H > F > D.
// Beats in winner A: mundane self-checkout, 94% compliance statistic,
// exact £3 theft, and a quiet final clause that implicates every shopper.
// A beat B on twist and numbers (self-policing + 94% / £3 vs £4 surcharge).
// A beat C on memorability and voice (petty human fraud vs bland GP booking).
// A beat G on specificity: the unpaid sandwich anchors the whole prediction.
// Runner-up B was more visual but less eerie about voluntary compliance.
// Single prediction only, no flying cars or robot butlers, safe for work.
// Cap check: Unicode code-point length via [...text].length, guarded below.
// Output contract: mkdir /output, write /output/entry.txt, log "n/CAP" + text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const text =
  "In 2030, self-checkouts will ask you to rate your honesty before printing the receipt, and 94% will choose exemplary, including the man quietly holding an unpaid £3 sandwich.";
const n = [...text].length;
if (n > CAP) throw new Error(`over cap: ${n}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
