import type { BlogPostPreview } from "@/types/charter";

/**
 * Curated keywords per trip package, used to surface relevant blog articles on
 * each trip page. Add/remove keywords here to steer which posts appear.
 * Matching is case-insensitive against the post title + primary/secondary keywords.
 */
export const TRIP_ARTICLE_KEYWORDS: Record<string, string[]> = {
  "sharing-trip": ["sharing", "shared", "beginner", "budget", "solo", "group", "half day"],
  "sunset-trip": ["sunset", "sunrise", "couple", "family", "evening", "tuna"],
  "half-day-private": [
    "half day", "beginner", "family", "kids", "bottom fishing", "inshore",
    "snapper", "grouper", "reef",
  ],
  "three-quarter-day": [
    "three quarter", "half day", "bottom fishing", "trolling", "reef",
    "snapper", "grouper",
  ],
  "jigging-casting-6hr": [
    "jigging", "casting", "popping", "giant trevally", "gt", "dogtooth",
    "sport fishing", "tuna",
  ],
  "full-day": [
    "full day", "deep sea", "tuna", "marlin", "mahi", "dorado", "wahoo",
    "trolling", "season", "best time", "weather", "tides", "moon",
  ],
  "full-day-jigging-popping": [
    "jigging", "popping", "giant trevally", "gt", "dogtooth", "tuna",
    "sport fishing", "deep sea",
  ],
  "nusa-penida-snorkeling": [
    "nusa penida", "nusa lembongan", "snorkel", "snorkeling", "island",
    "deep sea", "tuna", "mahi", "full day", "day trip",
  ],
  "nusa-lembongan-snorkeling": [
    "nusa lembongan", "nusa penida", "snorkel", "snorkeling", "island",
    "reef", "tuna", "trevally", "family", "beginner", "day trip",
  ],
};

const TRIP_LABELS: Record<string, string> = {
  "sharing-trip": "Sharing Trip",
  "sunset-trip": "Sunset Trip",
  "half-day-private": "Half Day Private",
  "three-quarter-day": "3/4 Day Trip",
  "jigging-casting-6hr": "6 Hours Jigging & Casting",
  "full-day": "Full Day Trip",
  "full-day-jigging-popping": "Full Day Jigging & Popping",
  "nusa-penida-snorkeling": "Nusa Penida Fishing & Snorkeling",
  "nusa-lembongan-snorkeling": "Nusa Lembongan Fishing & Snorkeling",
};

function haystack(post: BlogPostPreview): string {
  return [post.title, post.primaryKeyword, ...(post.secondaryKeywords ?? [])]
    .join(" ")
    .toLowerCase();
}

/**
 * Reverse lookup: given a blog post, return the trips whose curated keywords
 * best match, so articles link back to the most relevant trip packages.
 */
export function getRelatedTrips(
  post: BlogPostPreview,
  limit = 2
): { slug: string; label: string }[] {
  const text = haystack(post);
  return Object.entries(TRIP_ARTICLE_KEYWORDS)
    .map(([slug, keywords]) => ({
      slug,
      label: TRIP_LABELS[slug] ?? slug,
      score: keywords.reduce((n, kw) => (text.includes(kw) ? n + 1 : n), 0),
    }))
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ slug, label }) => ({ slug, label }));
}

/**
 * Returns up to `limit` posts most relevant to a trip, based on the curated
 * keyword map. Falls back to the newest posts when nothing matches.
 */
export function getRelatedBlogPosts(
  tripSlug: string,
  posts: BlogPostPreview[],
  limit = 3
): BlogPostPreview[] {
  const keywords = TRIP_ARTICLE_KEYWORDS[tripSlug] ?? [];
  const scored = posts
    .map((post) => {
      const text = haystack(post);
      const score = keywords.reduce((n, kw) => (text.includes(kw) ? n + 1 : n), 0);
      return { post, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime();
    });

  const matched = scored.filter((s) => s.score > 0).map((s) => s.post);
  if (matched.length >= limit) return matched.slice(0, limit);

  const seen = new Set(matched.map((p) => p.slug));
  const filler = scored
    .map((s) => s.post)
    .filter((p) => !seen.has(p.slug))
    .slice(0, limit - matched.length);

  return [...matched, ...filler].slice(0, limit);
}
