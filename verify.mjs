// Verifier: runs main.ts twice into two different output dirs and checks
// determinism (byte-identical), length (1-1000 Unicode code points),
// and non-whitespace-only content.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dirA = mkdtempSync(join(tmpdir(), "verify-a-"));
const dirB = mkdtempSync(join(tmpdir(), "verify-b-"));
try {
  execFileSync(process.execPath, ["main.ts"], {
    env: { ...process.env, MF_OUTPUT_DIR: dirA },
    stdio: "inherit",
  });
  execFileSync(process.execPath, ["main.ts"], {
    env: { ...process.env, MF_OUTPUT_DIR: dirB },
    stdio: "inherit",
  });
  const a = readFileSync(join(dirA, "entry.txt"));
  const b = readFileSync(join(dirB, "entry.txt"));
  const text = a.toString("utf8");
  const codePoints = [...text].length;
  const checks = {
    byteIdentical: a.equals(b),
    lengthInRange: codePoints >= 1 && codePoints <= 1000,
    notOnlyWhitespace: text.trim().length > 0,
  };
  console.log(`chars (code points): ${codePoints}`);
  console.log(`bytes: ${a.length}`);
  console.log(checks);
  if (Object.values(checks).every(Boolean)) {
    console.log("VERIFY: PASS");
  } else {
    console.log("VERIFY: FAIL");
    process.exit(1);
  }
} finally {
  rmSync(dirA, { recursive: true, force: true });
  rmSync(dirB, { recursive: true, force: true });
}
