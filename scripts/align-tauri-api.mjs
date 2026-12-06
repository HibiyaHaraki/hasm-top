// ###################################################
// File Name : align-tauri-api.mjs
// Purpose : Align Tauri JS API packages with the Rust crates in this checkout.
// Description : Installs the API version matching Cargo.lock without changing submodule manifests.
// ###################################################

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createLogger } from "../src/hasm_logger/src/react/logger.js";

const logger = createLogger("align-tauri-api");
const REPO_ROOT = path.resolve(fileURLToPath(import.meta.url), "..", "..");
const TAURI_API_VERSION = "2.12.0";
const SUBMODULES = [
  path.join(REPO_ROOT, "submodules", "hasm"),
  path.join(REPO_ROOT, "submodules", "hasm_markdown"),
];

for (const cwd of SUBMODULES) {
  const npmExecPath = process.env.npm_execpath;
  const result = npmExecPath && existsSync(npmExecPath)
    ? spawnSync(process.execPath, [npmExecPath, "install", "--no-save", "--ignore-scripts", "@tauri-apps/api@" + TAURI_API_VERSION], {
        cwd,
        stdio: "inherit",
      })
    : spawnSync(
        process.platform === "win32" ? "npm.cmd" : "npm",
        ["install", "--no-save", "--ignore-scripts", "@tauri-apps/api@" + TAURI_API_VERSION],
        { cwd, stdio: "inherit", shell: process.platform === "win32" },
      );

  if (result.status !== 0) {
    throw new Error(`Failed to align @tauri-apps/api in ${cwd}: npm exited with ${result.status ?? "no status"}`);
  }

  logger.info("Aligned Tauri JavaScript API package.", {
    packageVersion: TAURI_API_VERSION,
    submodule: path.relative(REPO_ROOT, cwd),
  });
}
