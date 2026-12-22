// Runs after `astro build` (npm's postbuild), over dist/:
//
// 1. Photos. Every photo under photos/, roster/ and news-photos/ gets smaller WebP copies (w/<path>-480.webp, -960,
//    -1440, never wider than the original) and a 1200×630 JPEG for link previews (og/<path>.jpg, cropped around what
//    matters in the picture). Each <img> showing one of those photos gets a srcset, so a phone or a small card
//    downloads a copy its size instead of the full photo; an <img> without `sizes` is taken to fill the screen width.
//    Copies are kept in .cache/images between builds and only remade when a photo changes.
// 2. Links. The host serves every page at an address ending in "/" (/roster/), and sends /roster there with a
//    redirect. Internal links get the slash, so no click and no crawler goes through a redirect.
// 3. Sitemap. News stories get their date as <lastmod>, read from the page's article:published_time.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const DIST = "dist";
const CACHE = ".cache/images";
const DIRS = ["photos", "roster", "news-photos"];
const WIDTHS = [480, 960, 1440];
const DEFAULT_SIZES = "(min-width: 1600px) 1600px, 100vw";

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const put = (from, to) => { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); };

// 1. Photos.
const started = Date.now();
const photos = new Map(); // "/photos/x.webp" → { width, widths }
let made = 0;
for (const dir of DIRS) {
  if (!existsSync(join(DIST, dir))) continue;
  for (const file of walk(join(DIST, dir)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f))) {
    const rel = relative(DIST, file).split("\\").join("/"); // photos/x.webp
    const stem = rel.replace(/\.[a-z]+$/i, "");
    const bytes = readFileSync(file);
    const key = createHash("sha1").update(bytes).digest("hex").slice(0, 12);
    const meta = await sharp(bytes).metadata();
    const width = meta.autoOrient?.width ?? meta.width;
    const widths = WIDTHS.filter((w) => w < width * 0.9);
    const jobs = [
      ...widths.map((w) => ({ out: `w/${stem}-${w}.webp`, make: () => sharp(bytes).rotate().resize({ width: w }).webp({ quality: 72, effort: 5 }) })),
      { out: `og/${stem}.jpg`, make: () => sharp(bytes).rotate().resize(1200, 630, { fit: "cover", position: sharp.strategy.attention }).flatten({ background: "#ffffff" }).jpeg({ quality: 80, mozjpeg: true }) },
    ];
    for (const job of jobs) {
      const cached = join(CACHE, key, job.out.replace(/\//g, "__"));
      if (!existsSync(cached)) { mkdirSync(dirname(cached), { recursive: true }); await job.make().toFile(cached); made++; }
      put(cached, join(DIST, job.out));
    }
    photos.set(`/${rel}`, { width, widths, stem });
  }
}
console.log(`postbuild: ${photos.size} photos, ${made} copies made (${((Date.now() - started) / 1000).toFixed(1)}s)`);

// 2. Pages: srcset on photos, slashes on internal links.
const srcsetFor = (src) => {
  const p = photos.get(src);
  if (!p || !p.widths.length) return null;
  return [...p.widths.map((w) => `/w/${p.stem}-${w}.webp ${w}w`), `${src} ${p.width}w`].join(", ");
};
const slash = (path) => {
  // "/roster" → "/roster/", "/about#pillars" → "/about/#pillars"; files (with a dot) and "/" stay.
  const m = path.match(/^(\/[^?#]*?)([?#].*)?$/);
  if (!m || m[1] === "/" || m[1].endsWith("/") || /\.[a-z0-9]+$/i.test(m[1]) || m[1].startsWith("//")) return path;
  return `${m[1]}/${m[2] ?? ""}`;
};
const pages = walk(DIST).filter((f) => f.endsWith(".html"));
let imgs = 0, links = 0;
for (const page of pages) {
  let html = readFileSync(page, "utf8");
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src || /\ssrcset=/.test(tag)) return tag;
    const set = srcsetFor(src);
    if (!set) return tag;
    imgs++;
    const extra = ` srcset="${set}"${/\ssizes=/.test(tag) ? "" : ` sizes="${DEFAULT_SIZES}"`}`;
    return tag.replace(/\s*\/?>$/, (end) => `${extra}${end.trim() === "/>" ? " />" : ">"}`);
  });
  html = html.replace(/(\shref=")(\/[^"]*)"/g, (all, pre, path) => {
    const fixed = slash(path);
    if (fixed !== path) links++;
    return `${pre}${fixed}"`;
  });
  writeFileSync(page, html);
}
console.log(`postbuild: ${pages.length} pages, ${imgs} photos given a srcset, ${links} links given their slash`);

// 3. Sitemap dates for news stories.
for (const map of readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
  const file = join(DIST, map);
  let xml = readFileSync(file, "utf8");
  xml = xml.replace(/<url><loc>([^<]+)<\/loc>/g, (all, loc) => {
    const path = new URL(loc).pathname;
    const html = join(DIST, path, "index.html");
    if (!existsSync(html)) return all;
    const date = readFileSync(html, "utf8").match(/<meta property="article:published_time" content="([^"]+)"/)?.[1];
    return date ? `${all}<lastmod>${date}</lastmod>` : all;
  });
  writeFileSync(file, xml);
}
