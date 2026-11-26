import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sign, in full:
//
//   DO NOT UNPLUG ANYTHING. THE GHOST IS OUR ONLY BACKUP.
//
// Why it is funny: it is written in the exact phrasing of a real
// "DO NOT UNPLUG" server-room sign, but the threat it protects is
// the haunting itself. The ghost literally is the backup
// infrastructure — deadpan collision of IT life and the supernatural.
// Nobody has ever planned a disaster-recovery strategy around a
// ghost before, and nobody in this server room has a better idea.

// Deterministic by construction: no randomness, no clock, no network,
// and no environment reads beyond MAKEFUN_OUTPUT_DIR, so repeated
// runs produce byte-identical output.

const SIGN_LINE =
  "DO NOT UNPLUG ANYTHING. THE GHOST IS OUR ONLY BACKUP.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, SIGN_LINE, "utf8");
