const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const unzipper = require("unzipper");
const { downloadFile } = require("./download-utils");
const pins = require("./runtime-pins.json");

const releaseRoot = "https://github.com/GravityPoet/ChordVox/releases/download";
const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");

// Each release contains a single executable. Never extract archive paths into the build.
async function installRuntime(id, { force = false, binDir, download = downloadFile } = {}) {
  if (!Object.hasOwn(pins, id)) throw new Error(`Unsupported runtime: ${id}`);
  const pin = pins[id];
  for (const hash of [pin.archiveSha256, pin.executableSha256]) {
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new Error(`Missing or invalid SHA-256: ${id}`);
  }
  const directory = binDir || path.resolve(__dirname, "../../resources/bin");
  fs.mkdirSync(directory, { recursive: true });
  const file = id + (pin.entry.endsWith(".exe") ? ".exe" : "");
  const output = path.join(directory, file);
  if (
    !force &&
    fs.existsSync(output) &&
    fs.lstatSync(output).isFile() &&
    sha256(fs.readFileSync(output)) === pin.executableSha256
  ) {
    console.log(`[${id}] verified cache (${pin.tag})`);
    return;
  }

  const stage = fs.mkdtempSync(path.join(directory, ".runtime-"));
  try {
    const zip = path.join(stage, pin.archive);
    await download(`${releaseRoot}/${pin.tag}/${pin.archive}`, zip);
    const bytes = fs.readFileSync(zip);
    if (sha256(bytes) !== pin.archiveSha256) throw new Error(`SHA-256 mismatch: ${pin.archive}`);
    const { files } = await unzipper.Open.buffer(bytes);
    if (files.length !== 1 || files[0].path !== pin.entry || files[0].type !== "File") {
      throw new Error(`Unexpected contents: ${pin.archive}`);
    }
    const binary = await files[0].buffer();
    if (sha256(binary) !== pin.executableSha256) throw new Error(`SHA-256 mismatch: ${file}`);
    const staged = path.join(stage, file);
    fs.writeFileSync(staged, binary, { mode: 0o755, flag: "wx" });
    fs.renameSync(staged, output);
    console.log(`[${id}] installed and verified ${pin.tag}`);
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
}

module.exports = { installRuntime };
