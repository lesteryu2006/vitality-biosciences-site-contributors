/**
 * Search and link-preview data for every page: structured data (schema.org JSON-LD) describing Vitality Biosciences
 * Bay Area, the site, each page's place in it and each news story; the 1200×630 preview image made for each photo
 * (scripts/postbuild.mjs makes them); and story dates read as calendar dates.
 *
 * Members are never described as people in structured data: names appear on the Roster page only.
 */
import { SITE, MISSION } from "../data/site";

export const ORIGIN = "https://www.vitalitybiosciences.org";
export const ORG_ID = `${ORIGIN}/#organization`;
export const SITE_ID = `${ORIGIN}/#website`;
export const abs = (path: string) => new URL(path, ORIGIN).href;

/** The page's address as search engines should know it: always with the trailing slash the host serves. */
export const pagePath = (path: string) => (path === "/" || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`);

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "November 6–7, 2026" or "April 11, 2026" → "2026-11-06" (the first day). A season ("Summer 2026") has no date. */
export function isoDate(text: string): string | undefined {
  const m = text.match(/([A-Za-z]+)\s+(\d{1,2})\b[^,]*,\s*(\d{4})/);
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[1].toLowerCase());
  if (month < 0) return undefined;
  return `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

/**
 * A calendar date as noon in Fremont, with that day's offset from UTC ("2026-07-19" → "2026-07-19T12:00:00-07:00"):
 * search engines want a publication time with a time zone, not a bare date.
 */
export function pacificNoon(date: string): string {
  const zone = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", timeZoneName: "longOffset" })
    .formatToParts(new Date(`${date}T20:00:00Z`))
    .find((p) => p.type === "timeZoneName")?.value;
  const offset = zone?.match(/[+-]\d{2}:\d{2}/)?.[0] ?? "-08:00";
  return `${date}T12:00:00${offset}`;
}

/** The preview image made for a photo of the site's own (JPEG, 1200×630); anything else is used as it is. */
export function previewImage(src: string): { url: string; width?: number; height?: number } {
  if (/^\/(photos|roster|news-photos)\/.+\.(webp|jpe?g|png)$/i.test(src)) {
    return { url: abs(`/og${src.replace(/\.[a-z]+$/i, "")}.jpg`), width: 1200, height: 630 };
  }
  return { url: abs(src) };
}

export const organization = {
  "@type": ["EducationalOrganization", "NGO"],
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: SITE.short,
  url: `${ORIGIN}/`,
  logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
  image: abs("/og/photos/mission-peak.jpg"),
  description: MISSION.lead,
  slogan: SITE.motto,
  foundingDate: String(SITE.founded),
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Fremont", addressRegion: "CA", addressCountry: "US" },
  areaServed: [
    { "@type": "City", name: "Fremont, California" },
    { "@type": "Place", name: "San Francisco Bay Area" },
  ],
  knowsAbout: ["Biosciences", "Biology research", "Environmental science", "Envirothon", "Forestry", "Tissue culture", "Science education", "Community service"],
  parentOrganization: { "@type": "Organization", name: "Vitality Institute", url: SITE.institute },
  sameAs: [SITE.instagram, SITE.facebook],
};

export const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${ORIGIN}/`,
  name: SITE.name,
  alternateName: SITE.short,
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
};

export type Crumb = { name: string; path: string };
export const breadcrumbs = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(pagePath(c.path)) })),
});
