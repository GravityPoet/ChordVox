#!/usr/bin/env node
const { parseArgs } = require("./lib/download-utils");
const { installRuntime } = require("./lib/pinned-runtime");
const pins = require("./lib/runtime-pins.json");

async function main() {
  const args = parseArgs();
  const ids = args.isCurrent
    ? ["whisper-server-" + args.platformArch]
    : Object.keys(pins).filter((id) => id.startsWith("whisper-server-"));
  for (const id of ids) await installRuntime(id, { force: args.isForce });
}

main().catch((error) => {
  console.error("[whisper-server] FAILED:", error.message);
  process.exitCode = 1;
});
