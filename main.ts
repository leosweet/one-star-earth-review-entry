// One-Star Reviews of Planet Earth.
// Writes a single-sentence one-star review of Planet Earth to
// <output>/entry.txt. Deterministic: no randomness, no clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The brochure said 'pale blue paradise', but the Wi-Fi dies in the lift, it rains on laundry day, and the ozone hole is still not fixed.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
