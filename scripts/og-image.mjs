#!/usr/bin/env node
// Renders the share image assets/og-image.png (1200×630) from the hero card in index.html, so it always shows the
// current design. Needs Chrome (or Edge) (headless). Run after the hero card or the slogan changes:
//   node scripts/og-image.mjs
// Then bump OG_VERSION in index.html and about/index.html (og:image ?v=…), so link previews fetch the new picture.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const cut = (from, to) => { const a = html.indexOf(from); const b = html.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`not found: ${from}`); return html.slice(a, b + to.length); };
const sprite = cut('<svg width="0" height="0" class="sprite"', "</svg>\n");
const logo = cut('<svg class="logo"', "</svg>");
const start = html.indexOf('<div class="mock-card">');
const card = html.slice(start, html.indexOf('<div class="mock-chat">', start)).trim();

const page = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link rel="stylesheet" href="../assets/site.css">
<style>
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: var(--bg); }
  .og { box-sizing: border-box; width: 1200px; height: 630px; padding: 72px 80px; display: grid; grid-template-columns: 1fr 500px; gap: 64px; align-items: center; }
  .og-brand { display: flex; align-items: center; gap: 16px; font-weight: 600; font-size: 34px; letter-spacing: -0.02em; color: var(--fg); }
  .og-brand .logo { width: 60px; height: 60px; }
  .og h1 { margin: 44px 0 0; font-size: 68px; line-height: 1.04; letter-spacing: -0.035em; color: var(--fg); }
  .og p.og-sub { margin: 24px 0 0; font-size: 24px; line-height: 1.45; color: var(--muted); max-width: 520px; }
  .og p.og-url { margin: 48px 0 0; font-family: var(--mono); font-size: 20px; letter-spacing: 0.08em; color: var(--muted); }
  .og .mock-card { margin: 0; }
</style></head><body>
${sprite}
<div class="og">
  <div>
    <div class="og-brand">${logo}<span>KontoMate</span></div>
    <h1>The full picture of your money.</h1>
    <p class="og-sub">Bank accounts, investments, crypto, gold and cash in one read-only view.</p>
    <p class="og-url">KONTOMATE.COM</p>
  </div>
  <div class="mock">${card}</div>
</div></body></html>`;

const tmp = path.join(root, "scripts", "og-image.tmp.html");
fs.writeFileSync(tmp, page);
const browsers = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
const bin = browsers.find((b) => fs.existsSync(b));
if (!bin) throw new Error("No Edge or Chrome found");
const out = path.join(root, "assets", "og-image.png");
try {
  execFileSync(bin, ["--headless=new", `--user-data-dir=${path.join(os.tmpdir(), "km-og-profile")}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--default-background-color=00000000", `--screenshot=${out}`, pathToFileURL(tmp).href], { stdio: "inherit" });
} finally { fs.unlinkSync(tmp); }
console.log(`wrote ${path.relative(root, out)}`);
