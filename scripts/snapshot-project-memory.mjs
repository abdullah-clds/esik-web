#!/usr/bin/env node
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const historyDir = join(root, "docs", "history");
const memoryPath = join(root, "docs", "PROJECT_MEMORY.md");

function sh(cmd, fallback = "") {
  try {
    return execSync(cmd, { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return fallback;
  }
}

const reason = process.argv.slice(2).join(" ").trim() || "manual-snapshot";
const branch = sh("git branch --show-current", "unknown");
const sha = sh("git rev-parse --short HEAD", "no-commits");

const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(
  now.getHours()
)}${pad(now.getMinutes())}`;

const safeReason = reason.replace(/[^a-zA-Z0-9-_]+/g, "-").replace(/^-+|-+$/g, "");

if (!existsSync(historyDir)) {
  mkdirSync(historyDir, { recursive: true });
}

if (!existsSync(memoryPath)) {
  console.error(`PROJECT_MEMORY.md not found at ${memoryPath}`);
  process.exit(1);
}

const memoryContent = readFileSync(memoryPath, "utf8");
const snapshotPath = join(historyDir, `${stamp}__${safeReason}__${sha}.md`);

const header = [
  `# Snapshot — ${stamp}`,
  "",
  `- Branch: ${branch}`,
  `- HEAD: ${sha}`,
  `- Reason: ${reason}`,
  "",
  "---",
  "",
].join("\n");

writeFileSync(snapshotPath, header + memoryContent);
console.log(`Snapshot written: ${snapshotPath}`);
