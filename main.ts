import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Somewhere between one sentence and the next, you paused. The light in the room had changed \u2014 late afternoon, the kind that turns a plain wall gold \u2014 and for a moment there was nothing to decide, nothing to weigh. Only the stillness, a cup gone cool beside you, and the quiet permission to stop. That minute is yours. It asks nothing of you, and it will still be there tomorrow: not loud, not demanding, just waiting on the shelf for the hand that reaches for it. Thank you for the minute you gave it.";

const outDir = process.env.MF_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
