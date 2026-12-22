# Instructions For AI Tools

This is the public website of Vitality Biosciences Bay Area. Anyone may ask an AI tool to change it. Follow this file.

## Making A Change

1. Work in the person's fork, on a new branch.
2. Make only the change they asked for. Keep it small, one topic for each pull request.
3. Run `npm ci` once, then `npm run build`. The build must pass.
4. Run `npm run dev`, open http://localhost:4410, and look at the changed page at phone and desktop widths.
5. Open a pull request to `main` here. Say what changed and add a screenshot if the change is visible. A maintainer reviews and merges it.

## Where Things Are

| To change | Edit |
|---|---|
| Facts, menus, roster, questions and answers | `src/data/site.ts` |
| News stories | `src/data/stories.ts` |
| Page layout and page text | `src/pages/` |
| Shared parts such as the header and cards | `src/components/` |
| Colors, fonts, spacing | `src/styles/global.css` |
| Photos | `public/photos/`, `public/roster/` (WebP, 2000px or less on the long side) |

## Rules

- Write "members," lowercase unless it starts a sentence. Never "students," "youth" or "high school."
- Write "parent/legal guardian," "Coach" and "Administration."
- Use Title Case for short labels, buttons and headings, without "the," "a" or "an." Use normal sentences for text.
- Keep the greens and the two fonts, Caudex and Libre Baskerville. Reuse existing components.
- Use few words. Do not invent facts, names, dates, quotes or results.
- Do not edit `src/content/handbook.md`. The Handbook is maintained elsewhere.
- Do not add packages, trackers, outside scripts or secrets.
- Do not add photos of people, or personal information, without permission from the program.
- When you remove or rename a page or story, add a redirect in `astro.config.mjs` and remove links and photos that are no longer used.
- Do not add AI credits anywhere: no "Generated with" lines, no `Co-Authored-By` lines for AI tools, no tool names in commits, pull requests or code.
