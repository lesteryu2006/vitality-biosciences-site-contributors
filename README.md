# Vitality Biosciences Bay Area Website

The public site for Vitality Biosciences Bay Area (Fremont, California) is live at [www.vitalitybiosciences.org](https://www.vitalitybiosciences.org/). This repository is its public contributor copy.

## Design Concept

The Vitality logo is light themed, so I went with the idea of what this website would look like if Apple designed it, then added some fun and personal touches.

The main focus is mobile. This site is largely going to be viewed by younger people, mostly on their phones, so it has to work well there first. Rounded panels and cards are one of the best ways to do that. They match the apps people already use every day, and each piece reads as its own block that is easy to tap and stacks cleanly on a narrow screen. On phones, Service Across Fields and News become rows of cards you swipe through, which keeps the page short.

A few other things to point out:

- The cover photo is a shot of Mission Peak over Fremont and the Bay, chosen to feel like a macOS wallpaper, as if there were a "macOS Fremont." It opens zoomed in and slowly drifts out.
- The navigation bar floats above the page, and each inner page sits on a rounded photo banner like a window.
- Service Across Fields pins member photos to a green fabric board with paper tape. On phones, the photo in the middle straightens as you swipe to it.
- The fonts (Caudex and Libre Baskerville) and the greens carry over from the original site and logo.

## Contribute

Anyone can suggest a change, by hand or with an AI tool.

**With An AI Tool**

Paste this into your tool and finish the last line:

> Fork https://github.com/lesteryu2006/vitality-biosciences-site-contributors and read AGENTS.md first. Make the change below, check that it builds, and open a pull request.
>
> Change:

**By Hand**

1. Fork this repository.
2. Create a branch in your fork and make your changes.
3. Open a pull request here. Describe what changed, with a screenshot for visual changes.

Every pull request is built automatically. Website maintainers review it and merge it here. Keep member information and unpublished photos out of forks and pull requests.

## Development

Astro, static output, Tailwind. The site uses Caudex for titles and Libre Baskerville for body text.

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [localhost:4410](http://localhost:4410). Run `npm run build` to check the static build.

Text and facts live in `src/data/site.ts` and `src/data/stories.ts`. Photos are in `public/photos` and `public/roster`. A `Photo` with no `src` shows a labeled placeholder naming the shot it waits for. The published handbook source is in `src/content/handbook.md`. Applications and member sign-in go to MyVitality.

Members write stories in MyVitality. Before each build, `scripts/fetch-news.mjs` pulls published Biosciences stories and their photos from the public news feed. These appear before the stories in `src/data/stories.ts`. Run `npm run news` to refresh the feed locally.
