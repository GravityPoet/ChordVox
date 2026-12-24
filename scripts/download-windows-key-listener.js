#!/usr/bin/env node
const { installRuntime } = require("./lib/pinned-runtime");

if (process.platform === "win32") {
  installRuntime("windows-key-listener", { force: process.argv.includes("--force") }).catch(
    (error) => {
      console.error("[windows-key-listener] FAILED:", error.message);
      process.exitCode = 1;
    }
  );
}
