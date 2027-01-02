#!/usr/bin/env node
/**
 * Combo bundler for templates in this monorepo.
 *
 * Produces TWO clean, buyer-ready outputs inside dist/:
 *   1. dist/<slug>-nextjs/ (+ .zip)       Standalone Next.js source project (zero @dp/* links)
 *   2. dist/<slug>-static-html/ (+ .zip)  Ready-to-host static HTML/CSS/JS export
 *
 * Usage:
 *   node scripts/bundle.mjs --template=templates/saas-tech/launchkit
 *   node scripts/bundle.mjs --template=templates/saas-tech/launchkit --skip-build
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const templateArg = args.find((a) => a.startsWith("--template="))?.split("=")[1];
const skipBuild = args.includes("--skip-build");
const skipZip = args.includes("--skip-zip");

if (!templateArg) {
  console.error("Usage: node scripts/bundle.mjs --template=templates/<niche>/<slug>");
  process.exit(1);
}

const templateDir = path.resolve(rootDir, templateArg);
if (!fs.existsSync(templateDir)) {
  console.error(`Template not found: ${templateDir}`);
  process.exit(1);
}

const slug = path.basename(templateDir);
const rootPkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
const tplPkg = JSON.parse(fs.readFileSync(path.join(templateDir, "package.json"), "utf8"));
const distDir = path.join(rootDir, "dist");
const nextBundleDir = path.join(distDir, `${slug}-nextjs`);
const staticBundleDir = path.join(distDir, `${slug}-static-html`);

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest, filterFn = () => true) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (!filterFn(srcPath, entry)) continue;
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, filterFn);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rewriteImportsInDir(dir) {
  const textExts = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css"]);
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteImportsInDir(fullPath);
      continue;
    }
    if (!textExts.has(path.extname(entry.name))) continue;
    const original = fs.readFileSync(fullPath, "utf8");
    const updated = original
      .replaceAll("@dp/ui", "@/components/ui")
      .replaceAll("@dp/sections", "@/components/sections")
      .replaceAll("@dp/utils", "@/lib/utils")
      .replaceAll("@dp/tokens/base.css", "../styles/tokens/base.css")
      .replaceAll("@dp/tokens/themes/", "../styles/tokens/themes/")
      .replace(/^\s*@source\s+["'][^"']*packages\/[^"']*["'];\s*\r?\n/gm, "");
    if (updated !== original) {
      fs.writeFileSync(fullPath, updated, "utf8");
    }
  }
}

function createLicense(name) {
  return `# Standard Template License

Product: ${name}
Version: ${tplPkg.version ?? "1.0.0"}

## Permitted Uses
- Build unlimited personal or commercial websites for yourself or your clients (subject to the tier purchased).
- Customize colors, fonts, copy, layout, and code freely.

## Restrictions
- You may not redistribute, resell, sublicense, or publish the template source files as a competing template or starter kit.
`;
}

function createZip(sourceDir, zipPath) {
  if (skipZip) return;
  fs.rmSync(zipPath, { force: true });
  if (process.platform === "win32") {
    execSync(
      `powershell -NoProfile -Command "Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${zipPath}' -Force"`,
      { stdio: "inherit" }
    );
  } else {
    execSync(`zip -r "${zipPath}" .`, { cwd: sourceDir, stdio: "inherit" });
  }
}

// 1. Build static export from the workspace template
const outDir = path.join(templateDir, "out");
if (!skipBuild) {
  console.log(`\n[1/4] Building ${tplPkg.name} (static export)...`);
  const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  execSync(`${npmCmd} run build --workspace=${tplPkg.name}`, {
    cwd: rootDir,
    stdio: "inherit",
  });
}

if (!fs.existsSync(outDir)) {
  console.error(`Expected static export directory not found: ${outDir}`);
  process.exit(1);
}

// 2. Assemble standalone Next.js source bundle
console.log(`\n[2/4] Bundling standalone Next.js source -> ${nextBundleDir}`);
ensureCleanDir(nextBundleDir);

copyDir(templateDir, nextBundleDir, (_srcPath, entry) => {
  return !["node_modules", ".next", "out", "dist"].includes(entry.name);
});

// Inline shared packages used by the template
copyDir(path.join(rootDir, "packages/ui/src"), path.join(nextBundleDir, "src/components/ui"));
copyDir(path.join(rootDir, "packages/sections/src"), path.join(nextBundleDir, "src/components/sections"));
copyDir(path.join(rootDir, "packages/utils/src"), path.join(nextBundleDir, "src/lib/utils"));
copyDir(path.join(rootDir, "packages/tokens/src"), path.join(nextBundleDir, "src/styles/tokens"));

// Rewrite workspace imports to local standalone alias/relative paths
rewriteImportsInDir(path.join(nextBundleDir, "src"));

// Strip @dp/* deps and produce clean standalone package.json
const standaloneDeps = Object.fromEntries(
  Object.entries(tplPkg.dependencies ?? {}).filter(([key]) => !key.startsWith("@dp/"))
);

const standalonePkg = {
  name: `${slug}-nextjs`,
  version: tplPkg.version ?? "1.0.0",
  private: true,
  scripts: {
    dev: "next dev",
    build: "next build",
    start: "next start",
  },
  dependencies: standaloneDeps,
  devDependencies: rootPkg.devDependencies ?? {},
};
fs.writeFileSync(
  path.join(nextBundleDir, "package.json"),
  JSON.stringify(standalonePkg, null, 2) + "\n",
  "utf8"
);

// Standalone next.config.mjs without workspace transpilePackages
fs.writeFileSync(
  path.join(nextBundleDir, "next.config.mjs"),
  `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Remove this line if deploying with SSR/API routes
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
`,
  "utf8"
);

fs.writeFileSync(
  path.join(nextBundleDir, "README.md"),
  `# ${slug} — Next.js + Tailwind CSS Bundle

A standalone Next.js App Router + Tailwind CSS v4 template with zero external workspace dependencies.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000 in your browser.

## Customize
- **Brand, copy, pricing & FAQ:** edit \`src/config/site.ts\`
- **Colors & dark mode tokens:** edit \`src/styles/tokens/themes/saas-minimal.css\`
- **Sections & components:** \`src/components/sections/\` and \`src/components/ui/\`

## Build & Deploy
- Run \`npm run build\` to generate a static export in \`out/\`.
- Deploy directly to Vercel, Netlify, or Cloudflare Pages.
`,
  "utf8"
);
fs.writeFileSync(path.join(nextBundleDir, "LICENSE.md"), createLicense(`${slug} (Next.js Bundle)`), "utf8");

// 3. Assemble standalone Static HTML bundle
console.log(`\n[3/4] Bundling Static HTML export -> ${staticBundleDir}`);
ensureCleanDir(staticBundleDir);
copyDir(outDir, staticBundleDir);
fs.writeFileSync(
  path.join(staticBundleDir, "README.md"),
  `# ${slug} — Static HTML Bundle

Ready-to-host HTML, CSS, and JavaScript export of **${slug}**.

## Deploy in Seconds
- **Netlify Drop:** Drag this folder into app.netlify.com/drop
- **Cloudflare Pages / Vercel / GitHub Pages:** Upload this folder as a static site
- **Local preview:** Run \`npx serve .\` inside this folder and open the local URL

> Tip: Because asset paths are root-relative (\`/_next/...\`), serve this folder from a web server rather than double-clicking \`index.html\` via \`file://\`.
`,
  "utf8"
);
fs.writeFileSync(path.join(staticBundleDir, "LICENSE.md"), createLicense(`${slug} (Static HTML Bundle)`), "utf8");

// 4. Create downloadable zips
console.log("\n[4/4] Creating zip archives...");
createZip(nextBundleDir, path.join(distDir, `${slug}-nextjs.zip`));
createZip(staticBundleDir, path.join(distDir, `${slug}-static-html.zip`));

console.log(`\nDone! Generated bundles in ${distDir}:`);
console.log(`  - ${slug}-nextjs/ (+ .zip)`);
console.log(`  - ${slug}-static-html/ (+ .zip)`);
