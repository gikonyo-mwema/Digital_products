#!/usr/bin/env node
/**
 * Pre-push & CI verification pipeline for the Digital Products monorepo.
 *
 * Checks:
 *   1. Git hygiene (no tracked secrets, .env files, zips, dist/, or node_modules/)
 *   2. Production build for every template under templates/*\/* with a package.json
 *   3. Standalone TypeScript check (tsc --noEmit) for every template with a tsconfig.json
 *   4. Bundle leak check (verifies standalone Next.js bundles contain zero @dp/ or monorepo @source refs)
 *
 * Flags:
 *   --skip-build   Skip Next.js production builds and bundle check (fast hygiene + typecheck)
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const skipBuild = process.argv.includes("--skip-build");
const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const tscBin = path.join(rootDir, "node_modules", "typescript", "bin", "tsc");

function fail(message) {
  console.error(`\n[FAIL] ${message}`);
  process.exit(1);
}

function listTemplates() {
  const templatesRoot = path.join(rootDir, "templates");
  const found = [];
  if (!fs.existsSync(templatesRoot)) return found;

  for (const nicheEntry of fs.readdirSync(templatesRoot, { withFileTypes: true })) {
    if (!nicheEntry.isDirectory()) continue;
    const nicheDir = path.join(templatesRoot, nicheEntry.name);
    for (const tplEntry of fs.readdirSync(nicheDir, { withFileTypes: true })) {
      if (!tplEntry.isDirectory()) continue;
      const tplDir = path.join(nicheDir, tplEntry.name);
      const pkgPath = path.join(tplDir, "package.json");
      if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
        found.push({
          slug: tplEntry.name,
          relPath: path.relative(rootDir, tplDir).replaceAll("\\", "/"),
          absPath: tplDir,
          name: pkg.name,
          hasTsConfig: fs.existsSync(path.join(tplDir, "tsconfig.json")),
        });
      }
    }
  }
  return found;
}

function checkGitHygiene() {
  console.log("\n[1/4] Checking Git hygiene (no secrets or build artifacts)...");
  const output = execSync("git ls-files", { cwd: rootDir, encoding: "utf8" });
  const tracked = output.split(/\r?\n/).filter(Boolean);

  const forbiddenRules = [
    { label: ".env file", test: (f) => /(^|\/)\.env($|\.)/.test(f) && !f.endsWith(".env.example") },
    { label: "private key/cert", test: (f) => /\.(pem|key)$/i.test(f) },
    { label: "archive file", test: (f) => /\.(zip|tar|tar\.gz|tgz|rar|7z)$/i.test(f) },
    { label: "build/release output", test: (f) => /^(dist|releases|out|\.next|node_modules)\//.test(f) },
    { label: "nested node_modules", test: (f) => f.includes("/node_modules/") },
    { label: "private assets", test: (f) => f.startsWith("assets-private/") },
  ];

  const violations = [];
  for (const file of tracked) {
    for (const rule of forbiddenRules) {
      if (rule.test(file)) {
        violations.push(`${file} (${rule.label})`);
      }
    }
  }

  if (violations.length > 0) {
    fail(`Forbidden files are tracked by Git:\n  - ${violations.join("\n  - ")}`);
  }
  console.log(`  OK — checked ${tracked.length} tracked files.`);
}

function scanForLeaks(dir, patterns, matches = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanForLeaks(fullPath, patterns, matches);
      continue;
    }
    const ext = path.extname(entry.name);
    if (![".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".json"].includes(ext)) continue;
    const content = fs.readFileSync(fullPath, "utf8");
    for (const pat of patterns) {
      if (pat.regex.test(content)) {
        matches.push(`${path.relative(rootDir, fullPath)} (${pat.label})`);
      }
    }
  }
  return matches;
}

const templates = listTemplates();
checkGitHygiene();

if (templates.length === 0) {
  console.log("\nNo templates with package.json found — skipping build & type checks.");
  process.exit(0);
}

console.log(`\nDiscovered ${templates.length} template(s): ${templates.map((t) => t.name).join(", ")}`);

if (skipBuild) {
  console.log("\n[2/4] Skipping production build (--skip-build).");
} else {
  console.log("\n[2/4] Running production builds...");
  for (const tpl of templates) {
    console.log(`  -> Building ${tpl.name} (${tpl.relPath})`);
    execSync(`${npmCmd} run build --workspace=${tpl.name}`, {
      cwd: rootDir,
      stdio: "inherit",
    });
  }
}

console.log("\n[3/4] Running TypeScript checks (tsc --noEmit)...");
if (!fs.existsSync(tscBin)) {
  fail("TypeScript binary not found. Run npm install first.");
}
for (const tpl of templates) {
  if (!tpl.hasTsConfig) continue;
  console.log(`  -> Type-checking ${tpl.name}`);
  execSync(`node "${tscBin}" --noEmit -p "${path.join(tpl.absPath, "tsconfig.json")}"`, {
    cwd: rootDir,
    stdio: "inherit",
  });
}

if (skipBuild) {
  console.log("\n[4/4] Skipping bundle leak check (--skip-build).");
} else {
  console.log("\n[4/4] Verifying standalone bundles (zero monorepo leaks)...");
  const leakPatterns = [
    { label: "@dp/ workspace reference", regex: /@dp\// },
    { label: "monorepo @source directive", regex: /@source\s+["'][^"']*packages\// },
  ];

  for (const tpl of templates) {
    console.log(`  -> Packaging & checking ${tpl.slug}`);
    execSync(
      `node "${path.join(rootDir, "scripts", "bundle.mjs")}" --template=${tpl.relPath} --skip-build --skip-zip`,
      { cwd: rootDir, stdio: "inherit" }
    );
    const nextBundleDir = path.join(rootDir, "dist", `${tpl.slug}-nextjs`);
    const leaks = scanForLeaks(nextBundleDir, leakPatterns);
    if (leaks.length > 0) {
      fail(`Monorepo leaks found in ${nextBundleDir}:\n  - ${leaks.join("\n  - ")}`);
    }
    console.log(`  OK — zero leaks in dist/${tpl.slug}-nextjs`);
  }
}

console.log("\n[PASS] All pre-push checks succeeded!\n");
