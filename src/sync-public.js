// Copies a finance-site build onto the repo root.
// Never deletes or overwrites sites/, src/, or .github/.
const fs = require("fs");
const path = require("path");

const repo = path.resolve(__dirname, "..");
const src = path.resolve(process.argv[2] || "");
if (!src || !fs.existsSync(path.join(src, "index.html")) || !fs.existsSync(path.join(src, "sitemap.xml"))) {
  console.error("usage: node src/sync-public.js <build-dir>");
  process.exit(1);
}
const home = fs.readFileSync(path.join(src, "index.html"), "utf8");
if (!home.includes("https://cobros.stackpodium.com") || !home.includes("https://buy.stripe.com/eVqdR2cElgmP5Kyf0o7Zu00") || home.includes("asesorias.stackpodium.com")) {
  throw new Error("build dir is not the finance homepage");
}
if (fs.existsSync(path.join(src, "sites")) || fs.existsSync(path.join(src, "src"))) {
  throw new Error("refusing to sync a build that contains sites/ or src/");
}

const protectedNames = new Set([
  ".git",
  ".github",
  ".gitignore",
  ".deploy-trigger",
  "sites",
  "src",
  "README.md",
  "_site",
]);

const legacyDirs = [
  "ai-editor",
  "browser-game",
  "coding-agent",
  "compare",
  "custom-agent",
  "es",
  "first-app",
  "interface",
  "internal-tool",
  "mobile-app",
  "no-code-agent",
  "playforge",
  "privacy",
  "pt",
  "saas-mvp",
  "sponsor",
  "zh",
];

for (const name of legacyDirs) {
  if (protectedNames.has(name)) throw new Error("legacy name is protected: " + name);
  fs.rmSync(path.join(repo, name), { recursive: true, force: true });
}
fs.rmSync(path.join(repo, "sponsor.css"), { force: true });

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const ent of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, ent.name);
    const b = path.join(to, ent.name);
    if (ent.isDirectory()) copyDir(a, b);
    else if (ent.isFile()) fs.copyFileSync(a, b);
    else throw new Error("unexpected entry " + a);
  }
}

for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
  if (protectedNames.has(ent.name)) throw new Error("build contains protected name " + ent.name);
  const dest = path.join(repo, ent.name);
  fs.rmSync(dest, { recursive: true, force: true });
  if (ent.isDirectory()) copyDir(path.join(src, ent.name), dest);
  else fs.copyFileSync(path.join(src, ent.name), dest);
}

if (!fs.existsSync(path.join(repo, "sites", "asesorias", "index.html"))) {
  throw new Error("sites/asesorias is missing after sync");
}
console.log("synced public site into the repo root; sites/asesorias left in place");
