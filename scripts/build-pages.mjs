import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apiDir = path.join(root, "src", "app", "api");
const apiBackup = path.join(path.dirname(root), `portfolio-api-backup-${process.pid}`);

let moved = false;
try {
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, apiBackup);
    moved = true;
  }

  const result = spawnSync("npx", ["next", "build"], {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, STATIC_EXPORT: "1" },
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    fs.writeFileSync(path.join(root, "out", ".nojekyll"), "");
    console.log("Static export ready in ./out");
  }
} finally {
  if (moved && fs.existsSync(apiBackup)) {
    fs.renameSync(apiBackup, apiDir);
  }
}
