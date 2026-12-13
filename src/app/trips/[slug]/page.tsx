import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTripPackageBySlug, getTripPackages, getCharter, getBlogPosts } from "@/lib/data";
import { getRelatedBlogPosts } from "@/lib/related";
import { TRIP_IMAGES, TRIP_IMAGE_FALLBACK } from "@/lib/ui-data";
import { SITE_URL, TARGET_SPECIES, TECHNIQUES } from "@/lib/constants";
import { isExcursion, splitTrips } from "@/lib/trip-categories";
import TripDetail from "@/components/TripDetail";

export const revalidate = 60;

function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).trim()}…`;
}

export async function generateStaticParams() {
  const trips = await getTripPackages();
  return trips.filter((t) => !isExcursion(t.slug)).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = await getTripPackageBySlug(slug);
  if (!trip || isExcursion(slug)) return {};
  const image = TRIP_IMAGES[slug] ?? TRIP_IMAGE_FALLBACK;
  const description = metaDescription(trip.description);
  return {
    title: `${trip.name} — Private Charter from Serangan`,
    description,
    alternates: { canonical: `/trips/${slug}` },
    openGraph: {
      title: `${trip.name} — Bali Fishing Charter`,
      description,
      url: `${SITE_URL}/trips/${slug}`,
      type: "website",
      images: [{ url: image, width: 1200, height: 750, alt: `${trip.name} — Bali fishing charter` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${trip.name} — Bali Fishing Charter`,
      description,
      images: [image],
    },
  };
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (isExcursion(slug)) notFound();

  const [trip, allTrips, charter, blogPosts] = await Promise.all([
    getTripPackageBySlug(slug),
    getTripPackages(),
    getCharter(),
    getBlogPosts(),
  ]);
  if (!trip) notFound();

  const overall = charter?.ratingSnapshot?.overall ?? 4.4;
  const reviewCount = charter?.ratingSnapshot?.reviewCount ?? 126;
  const { fishingTrips } = splitTrips(allTrips);
  const otherTrips = fishingTrips.filter((t) => t.slug !== slug).slice(0, 3);
  const relatedPosts = getRelatedBlogPosts(slug, blogPosts, 3);

  return (
    <TripDetail
      trip={trip}
      overall={overall}
      reviewCount={reviewCount}
      otherTrips={otherTrips}
      relatedPosts={relatedPosts}
      basePath="/trips"
      parentLabel="Trip Packages"
      otherTripsTitle="Other Fishing Trips to Consider"
      species={charter?.targetSpecies ?? TARGET_SPECIES}
      techniques={charter?.techniques ?? TECHNIQUES}
    />
  );
}
