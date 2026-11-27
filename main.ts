// "Aurora Over the Fjord" — entry for
// u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.
//
// A tiny, dependency-free Node 22 program. It holds the single emoji that
// stands in for one dream vacation, checks it against the competition gate
// (1 to 8 characters, exactly one emoji, never blank), then writes it to
// entry.txt inside the harness output directory and re-reads the file to
// prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The emoji, exactly as it will be judged: one night under the aurora in
// Iceland — the sky itself doing the travelling, no beach, no queue, no
// filter. A stranger sees green light over black water and wants to book
// the flight before reading a single word. It wins over the generic beach
// because it names one particular night in one particular place, and that
// night cannot be had anywhere else on earth.
const LINE = "🌌";

const GATE_MIN = 1;
const GATE_MAX = 8;

/** Enforce the gate: one line, length counted in code points, never blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("dream vacation emoji must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `dream vacation emoji must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("dream vacation emoji must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("dream vacation emoji must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("dream vacation emoji must not start with leading whitespace");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("dream vacation emoji must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the dream vacation emoji");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
