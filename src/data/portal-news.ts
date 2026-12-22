/**
 * News stories written in MyVitality and published there by the Communications Committee Chair, as
 * scripts/fetch-news.mjs copied them before the build (src/data/portal-news.json, not in git). Missing
 * file, no stories. A story whose address is already taken by a story in stories.ts gets "-2" added.
 */
import type { Story } from "./stories";

const files = import.meta.glob<{ default: { stories: Story[] } }>("./portal-news.json", { eager: true });
const fetched = Object.values(files)[0]?.default.stories ?? [];

export function portalStories(taken: Iterable<string>): Story[] {
  const used = new Set(taken);
  return fetched.map((story) => {
    let slug = story.slug;
    for (let n = 2; used.has(slug); n++) slug = `${story.slug}-${n}`;
    used.add(slug);
    return { ...story, slug };
  });
}
