import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = process.platform === "darwin" ? "scripts/dist-mac.mjs" : null;
const command = script ? process.execPath : process.platform === "win32" ? "npx.cmd" : "npx";
const args = script ? [path.join(root, script), ...process.argv.slice(2)] : ["electron-builder", ...process.argv.slice(2)];
const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
process.exit(result.status ?? 1);
