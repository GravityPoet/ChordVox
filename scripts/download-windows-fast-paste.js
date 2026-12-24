#!/usr/bin/env node
const { installRuntime } = require("./lib/pinned-runtime");

if (process.platform === "win32") {
  installRuntime("windows-fast-paste", { force: process.argv.includes("--force") }).catch(
    (error) => {
      console.error("[windows-fast-paste] FAILED:", error.message);
      process.exitCode = 1;
    }
  );
}
