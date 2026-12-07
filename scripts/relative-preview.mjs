// Copies dist/ to preview/ with every site-absolute link made relative, so the built site opens from any folder or
// host (a private preview link, a zip, a file on disk) without a server. Page links point at their index.html.
// Run after `npm run build`: node scripts/relative-preview.mjs
import { cpSync, renameSync, rmSync, readdirSync, statSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, posix } from "node:path";

const out = "preview";
rmSync(out, { recursive: true, force: true });
cpSync("dist", out, { recursive: true });
// Some hosts reserve names that start with "_", so Astro's _astro folder becomes assets.
renameSync(join(out, "_astro"), join(out, "assets"));

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// Not needed for a preview: the sitemaps.
for (const f of walk(out)) if (f.endsWith(".xml")) rmSync(f);

const missing = new Set();
const target = (p) => {
  const clean = p.replace(/^\/+|\/+$/g, "");
  for (const c of [clean ? `${clean}/index.html` : "index.html", clean, `${clean}.html`])
    if (c && existsSync(join(out, c)) && statSync(join(out, c)).isFile()) return c;
  return null;
};
const fix = (file, url) => {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  const [, raw, rest] = url.match(/^([^?#]*)(.*)$/);
  const path = raw.replace(/^\/_astro\//, "/assets/");
  const t = target(path);
  if (!t) { missing.add(url); return url; }
  return (posix.relative(posix.dirname(file), t) || "index.html") + rest;
};

for (const abs of walk(out)) {
  const file = abs.slice(out.length + 1).split("\\").join("/");
  if (!/\.(html|css)$/.test(file)) continue;
  let s = readFileSync(abs, "utf8");
  s = s.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (_, q, u) => `url(${q}${fix(file, u)}${q})`);
  if (file.endsWith(".html")) {
    s = s.replace(/\b(href|src|poster|action)="(\/[^"]*)"/g, (_, a, u) => `${a}="${fix(file, u)}"`);
    s = s.replace(/\bsrcset="([^"]*)"/g, (_, v) =>
      `srcset="${v.split(",").map((part) => part.trim().replace(/^\S+/, (u) => fix(file, u))).join(", ")}"`);
    s = s.replace(/(content="\d+;\s*url=)(\/[^"]*)"/gi, (_, pre, u) => `${pre}${fix(file, u)}"`);
  }
  writeFileSync(abs, s);
}

// Leave out images no page shows (spare photos and headshots waiting in public/).
const pages = walk(out).filter((f) => /\.(html|css)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
for (const f of walk(out))
  if (/\.(webp|png|jpe?g|gif|svg)$/.test(f) && !pages.includes(f.split(/[\\/]/).pop())) rmSync(f);

const count = walk(out).length;
console.log(`preview/: ${count} files`);
if (missing.size) { console.error("Unresolved:", [...missing].join(" ")); process.exit(1); }
