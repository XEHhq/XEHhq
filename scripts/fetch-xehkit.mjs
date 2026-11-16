// Build-time loader for XEHkit components.
//
// XEHkit lives at https://gitlab.com/xehhq/XEHkit. We pin the clone to a tag
// and shallow-clone it into .vendor/xehkit. The site imports components and
// description.md files straight from the clone, so GitLab API calls are
// never made during builds or at runtime.
//
// To ship a new XEHkit release in the site: bump XEHKIT_PIN, rebuild.

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const XEHKIT_PIN = "v0.4.2";
const REPO = "https://gitlab.com/xehhq/XEHkit.git";

const vendorRoot = join(process.cwd(), ".vendor");
const target = join(vendorRoot, "xehkit");
const pinFile = join(target, ".pin");

mkdirSync(vendorRoot, { recursive: true });

if (existsSync(pinFile) && readFileSync(pinFile, "utf8").trim() === XEHKIT_PIN) {
  console.log(`[xehkit] already at ${XEHKIT_PIN}`);
  process.exit(0);
}

if (existsSync(target)) {
  rmSync(target, { recursive: true, force: true });
}

console.log(`[xehkit] cloning ${REPO} at ${XEHKIT_PIN}`);
execFileSync(
  "git",
  ["clone", "--depth", "1", "--branch", XEHKIT_PIN, REPO, target],
  { stdio: "inherit" }
);
writeFileSync(pinFile, XEHKIT_PIN);
console.log(`[xehkit] ready in .vendor/xehkit`);
