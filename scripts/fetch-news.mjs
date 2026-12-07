// Copies the News stories members wrote in MyVitality (published by the Communications Committee Chair) into
// the site before it builds: their text to src/data/portal-news.json and their photos to public/news-photos/.
// Runs before every `npm run build`; `npm run news` runs it alone.
//
// PORTAL_URL picks the portal (default https://portal.vitalitybiosciences.org). If the portal cannot be reached,
// a CI build fails, so the site already online stays as it was; a local build keeps the last copy and warns.
// A portal without the News endpoint yet (404) gives an empty list.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PORTAL = (process.env.PORTAL_URL || "https://portal.vitalitybiosciences.org").replace(/\/$/, "");
const PROGRAM = "biosciences";
const DATA = "src/data/portal-news.json";
const PHOTOS = "public/news-photos";
const VERSION = "public/news-version.txt";
const strict = !!process.env.CI;

function stop(message) {
  if (strict) {
    console.error(`[news] ${message}`);
    process.exit(1);
  }
  console.warn(`[news] ${message} Keeping the last copy${existsSync(DATA) ? "" : " (none yet)"}.`);
  process.exit(0);
}

async function get(url) {
  try {
    return await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { "User-Agent": "vitality-biosciences-site build" } });
  } catch (error) {
    stop(`Could not reach ${url}: ${error.message}.`);
  }
}

const res = await get(`${PORTAL}/api/public/news?program=${PROGRAM}`);
let feed = { version: "none", stories: [] };
if (res.status === 404) console.warn("[news] The portal has no News endpoint yet; no portal stories.");
else if (!res.ok) stop(`The portal answered ${res.status}.`);
else feed = await res.json();
if (!Array.isArray(feed.stories)) stop("The portal sent something that is not a list of stories.");

mkdirSync(PHOTOS, { recursive: true });
const kept = new Set();
const types = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

/** Downloads one photo once and returns its address on this site. */
async function copy(src) {
  if (!src) return src;
  const url = new URL(src, PORTAL);
  const id = url.pathname.split("/").pop();
  if (!/^[0-9a-f-]{36}$/i.test(id)) stop(`Unexpected photo address ${src}.`);
  const known = readdirSync(PHOTOS).find((f) => f.startsWith(id));
  if (known) { kept.add(known); return `/news-photos/${known}`; }
  const photo = await get(url);
  if (!photo.ok) stop(`Photo ${id} answered ${photo.status}.`);
  const ext = types[photo.headers.get("content-type")?.split(";")[0] ?? ""];
  if (!ext) stop(`Photo ${id} is not a JPEG, PNG or WebP.`);
  const name = `${id}${ext}`;
  writeFileSync(join(PHOTOS, name), Buffer.from(await photo.arrayBuffer()));
  kept.add(name);
  return `/news-photos/${name}`;
}

const stories = [];
for (const s of feed.stories) {
  stories.push({
    ...s,
    cover: await copy(s.cover),
    sections: await Promise.all(s.sections.map(async (x) => (x.photo ? { ...x, photo: { ...x.photo, src: await copy(x.photo.src) } } : x))),
    ...(s.gallery ? { gallery: await Promise.all(s.gallery.map(async (g) => ({ ...g, src: await copy(g.src) }))) } : {}),
  });
}

// Photos of stories that were taken down or changed go with them.
for (const f of readdirSync(PHOTOS)) if (!kept.has(f)) rmSync(join(PHOTOS, f));
writeFileSync(DATA, `${JSON.stringify({ version: feed.version, stories }, null, 2)}\n`);
writeFileSync(VERSION, `${feed.version}\n`);
console.log(`[news] ${stories.length} portal ${stories.length === 1 ? "story" : "stories"} (version ${feed.version}).`);
