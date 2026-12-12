// A loading screen tip for surviving everyday adult life.
// Final angle: the self-checkout machine as adulthood's witness —
// fake-helpful instruction first, then one clean turn: it saw everything.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip: string =
  "Tip: At self-checkout, place your dignity in the bagging area; the unexpected-item warning is adulthood confirming it saw everything.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip, "utf8");
console.log(tip);
