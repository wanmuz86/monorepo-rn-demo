import fs from "node:fs";
import path from "node:path";

const hostAppNodeModules = path.resolve("apps/hostapp/node_modules");
const rootNodeModules = path.resolve("node_modules");

function ensureHostappNodeModules() {
  if (!fs.existsSync(rootNodeModules)) {
    console.warn(
      "Root node_modules missing; run `yarn install` first so the hostapp symlink can be created."
    );
    return;
  }

  try {
    const stats = fs.lstatSync(hostAppNodeModules);
    if (stats.isSymbolicLink()) {
      fs.unlinkSync(hostAppNodeModules);
    } else {
      fs.rmSync(hostAppNodeModules, { recursive: true, force: true });
    }
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }

  fs.symlinkSync(rootNodeModules, hostAppNodeModules, "dir");
}

ensureHostappNodeModules();

