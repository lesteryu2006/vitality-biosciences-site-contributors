/**
 * /llms.txt: a plain summary of the site and its pages for AI assistants and answer engines (llmstxt.org), so they
 * describe Vitality Biosciences Bay Area from its own words.
 */
import type { APIRoute } from "astro";
import { SITE, MISSION } from "../data/site";
import { STORIES } from "../data/stories";
import { ORIGIN } from "../lib/seo";

const pages: [string, string, string][] = [
  ["About Vitality", "/about/", "Who Vitality is, its mission and its pillars: Science, Leadership and Service."],
  ["Offer Of Vitality", "/offer/", "The commitments members make to one another."],
  ["Roster", "/roster/", "The current members, with class, committee and role."],
  ["Research", "/research/", "Lab projects and field work by members."],
  ["Competitions", "/competitions/", "Envirothon, the Forestry Challenge and the CNSI Nanovation Competition."],
  ["Research Workshops", "/workshops/", "Hands-on science taught by members to grades 6–8 in a BSL-2 laboratory."],
  ["News", "/news/", "Stories written by members."],
  ["Admissions", "/apply/", "How to apply."],
  ["Handbook", "/handbook/", "The Vitality Handbook: the commitments, structure and standards of membership."],
  ["Support", "/support/", "Giving, sponsorship and partnership."],
];

export const GET: APIRoute = () => {
  const text = [
    `# ${SITE.name}`,
    "",
    `> ${MISSION.lead}`,
    "",
    `${SITE.name} is based in ${SITE.place} and was founded in ${SITE.founded}. Motto: "${SITE.motto}". It is part of Vitality Institute (${SITE.institute}). Contact: ${SITE.email}.`,
    "",
    "## Pages",
    "",
    ...pages.map(([name, path, about]) => `- [${name}](${ORIGIN}${path}): ${about}`),
    "",
    "## News",
    "",
    ...STORIES.map((s) => `- [${s.title}](${ORIGIN}/news/${s.slug}/): ${s.summary}`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
