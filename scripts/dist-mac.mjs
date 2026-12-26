import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(tmpdir(), "wav-to-mp3-builder");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const builder = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(
  builder,
  ["electron-builder", "--mac", `-c.directories.output=${out}`, ...process.argv.slice(2)],
  { cwd: root, stdio: "inherit" },
);
if (result.status !== 0) process.exit(result.status ?? 1);

const release = path.join(root, "release");
mkdirSync(release, { recursive: true });
for (const name of readdirSync(out)) {
  if (name === "builder-debug.yml") continue;
  if (!/\.(dmg|zip|blockmap|yml)$/.test(name)) continue;
  cpSync(path.join(out, name), path.join(release, name));
}
