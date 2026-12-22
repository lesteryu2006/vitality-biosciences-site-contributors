// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The public site for Vitality Biosciences Bay Area. Static pages only; applications and Member sign-in live
// on the portal (LINKS in src/data/site.ts).
export default defineConfig({
  site: "https://www.vitalitybiosciences.org",
  integrations: [sitemap()],
  // The Google Site's addresses, sent on so old links and search results still land. Targets end in "/" as the
  // host serves them, so the redirect page's refresh and canonical name the final address.
  redirects: {
    "/home": "/",
    "/mission": "/about/",
    "/pillars": "/about/#pillars",
    "/impact": "/support/",
    "/partners": "/support/",
    "/research-workshops": "/workshops/",
    "/events-and-projects": "/news/",
    "/the-offer-of-vitality": "/offer/",
    "/events-and-projects/cauliflower-clones": "/news/",
    "/news/cauliflower-clones": "/news/",
    "/events-and-projects/vitality-teams-spotted-in-the-wilderness-during-the-2026-santa-cruz-fc": "/news/santa-cruz-forestry-challenge-2026/",
    "/events-and-projects/the-mountain-goats-take-on-mississippi-during-the-2026-ncf-envirothon": "/news/ncf-envirothon-2026/",
    "/events-and-projects/2026-vitality-summer-research-workshops-recap": "/news/summer-workshops-2026/",
    "/events-and-projects/hab-infographic": "/news/harmful-algal-blooms/",
    "/events-and-projects/vitality-places-first-overall-at-the-2026-envirothon-ca-state-championships": "/news/ca-envirothon-2026/",
    "/events-and-projects/san-francisco-team-bonding": "/news/san-francisco-team-bonding/",
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
