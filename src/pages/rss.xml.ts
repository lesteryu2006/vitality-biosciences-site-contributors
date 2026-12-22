/**
 * News as an RSS feed (/rss.xml), newest first, so feed readers and search engines pick up new stories. A story dated
 * by season only ("Summer 2026") goes without a publication date.
 */
import type { APIRoute } from "astro";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "../data/site";
import { STORIES } from "../data/stories";
import { ORIGIN, abs, isoDate, pagePath } from "../lib/seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const size = (src: string) => { const f = join(process.cwd(), "public", src); return existsSync(f) ? statSync(f).size : 0; };
const rfc822 = (iso: string) => new Date(`${iso}T12:00:00-08:00`).toUTCString();

export const GET: APIRoute = () => {
  const items = STORIES.map((s) => {
    const url = abs(pagePath(`/news/${s.slug}`));
    const date = isoDate(s.date);
    return [
      "<item>",
      `<title>${esc(s.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<description>${esc(s.summary)}</description>`,
      ...s.tags.map((t) => `<category>${esc(t)}</category>`),
      date ? `<pubDate>${rfc822(date)}</pubDate>` : "",
      s.cover ? `<enclosure url="${abs(s.cover)}" type="image/webp" length="${size(s.cover)}" />` : "",
      "</item>",
    ].join("");
  });
  const newest = STORIES.map((s) => isoDate(s.date)).find(Boolean);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${esc(SITE.name)} News</title>`,
    `<link>${ORIGIN}/news/</link>`,
    `<atom:link href="${ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />`,
    `<description>Lab projects, competitions, Research Workshops and service at ${esc(SITE.name)} in Fremont, California, written by members.</description>`,
    "<language>en-us</language>",
    newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : "",
    `<image><url>${ORIGIN}/icon-512.png</url><title>${esc(SITE.name)} News</title><link>${ORIGIN}/news/</link></image>`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
