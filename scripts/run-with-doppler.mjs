#!/usr/bin/env node

import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage: node scripts/run-with-doppler.mjs <command> [args...]");
  process.exit(1);
}

function hasWorkingDopplerSession() {
  const result = spawnSync("doppler", ["me"], {
    cwd: process.cwd(),
    encoding: "utf8",
    shell: true,
  });

  if (result.status === 0) {
    return true;
  }

  const combinedOutput = `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
  if (combinedOutput) {
    console.warn(
      "[doppler] Auth is unavailable for this shell. Falling back to local command execution.",
    );
    console.warn(`[doppler] ${combinedOutput}`);
  }

  return false;
}

const command = hasWorkingDopplerSession()
  ? ["doppler", "run", "--", ...args]
  : args;

const result = spawnSync(command[0], command.slice(1), {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: true,
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
