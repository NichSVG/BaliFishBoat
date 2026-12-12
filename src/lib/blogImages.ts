/**
 * Blog cover images — real boat / equipment / setup photography.
 * Assigns a stable, topic-appropriate photo to each post. No CMS changes needed:
 * posts without an uploaded ogImage still get a relevant local image.
 */

export interface BlogImage {
  src: string;
  alt: string;
}

function series(prefix: string, count: number, alt: string): BlogImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/images/boat/${prefix}-${String(i + 1).padStart(2, "0")}.jpg`,
    alt,
  }));
}

const BOAT_IMAGES = series(
  "boat-exterior",
  11,
  "The Bountiful Bali fishing charter boat at Serangan harbor, Bali",
);

const GEAR_IMAGES = series(
  "equipment",
  6,
  "Rods, reels and safety gear on board a Bali fishing charter",
);

const SETUP_IMAGES = series(
  "fishing-setup",
  7,
  "Fishing setup with rods and cushioned seating on a Bali charter boat",
);

const GEAR_KEYWORDS = [
  "gear", "equipment", "tackle", "rod", "reel", "lure", "bait", "rig",
  "whats included", "included", "license", "licence", "beginner", "setup",
];

const SETUP_KEYWORDS = [
  "technique", "jigging", "popping", "trolling", "casting", "bottom fishing",
  "sport fishing",
];

const BOAT_KEYWORDS = [
  "boat", "yacht", "jukung", "charter vs", "boat tour", "serangan", "crossing",
  "nusa", "island", "weather", "seaside", "seasick", "family", "couple",
  "group", "solo", "deep sea",
];

interface BlogImageSource {
  slug: string;
  title?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
}

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getBlogImage(post: BlogImageSource): BlogImage {
  const text = [post.title, post.primaryKeyword, ...(post.secondaryKeywords ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  let pool: BlogImage[] = [...BOAT_IMAGES, ...GEAR_IMAGES, ...SETUP_IMAGES];

  if (GEAR_KEYWORDS.some((kw) => text.includes(kw))) {
    pool = [...GEAR_IMAGES, ...SETUP_IMAGES];
  } else if (SETUP_KEYWORDS.some((kw) => text.includes(kw))) {
    pool = SETUP_IMAGES;
  } else if (BOAT_KEYWORDS.some((kw) => text.includes(kw))) {
    pool = BOAT_IMAGES;
  }

  return pool[hash(post.slug) % pool.length];
}
