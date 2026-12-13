import type { Metadata } from "next";
import Link from "next/link";
import { Fish, Waves } from "lucide-react";
import TripCard from "@/components/TripCard";
import Reveal from "@/components/Reveal";
import { getTripPackages } from "@/lib/data";
import { splitTrips, isExcursionNew } from "@/lib/trip-categories";
import { EXCURSION_GUIDES } from "@/lib/excursion-guides";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/constants";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bali Fishing & Snorkeling Excursions — Nusa Penida & Lembongan",
  description:
    "Full-day fishing and snorkeling excursions from Serangan to Nusa Penida and Nusa Lembongan. Troll for tuna, then snorkel the reefs — all-inclusive, private boat.",
  alternates: { canonical: "/excursions" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Bali Fishing & Snorkeling Excursions — Nusa Penida & Lembongan",
    description:
      "Full-day fishing and snorkeling excursions to Nusa Penida and Nusa Lembongan from Serangan, Bali.",
    url: `${SITE_URL}/excursions`,
  },
  twitter: {
    images: [DEFAULT_OG_IMAGE.url],
    card: "summary_large_image",
    title: "Bali Fishing & Snorkeling Excursions — Nusa Penida & Lembongan",
    description:
      "Full-day fishing and snorkeling excursions to Nusa Penida and Nusa Lembongan from Serangan, Bali.",
  },
};

export default async function ExcursionsPage() {
  const trips = await getTripPackages();
  const { excursions } = splitTrips(trips);
  const showNew = isExcursionNew();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      {/* Header */}
      <div className="mb-10 lg:mb-14 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-600 mb-3">
          Excursions
        </p>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-primary-950">
            Fishing &amp; Snorkeling Excursions
          </h1>
          {showNew && (
            <span className="rounded-full bg-gold-400 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-primary-950">
              New!
            </span>
          )}
        </div>
        <p className="text-lg text-slate-600 leading-relaxed mb-4">
          Cross the Badung Strait to Nusa Penida and Nusa Lembongan. Troll the drop-offs for
          tuna and mahi mahi, then anchor over a reef to snorkel — a full day of fishing and
          swimming on your own private boat.
        </p>
        <Link
          href="/trips"
          className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline"
        >
          Looking for a pure fishing charter? Browse fishing trips →
        </Link>
      </div>

      {/* Excursion cards */}
      {excursions.length === 0 ? (
        <p className="text-center text-slate-500 py-12">
          Our excursion is being prepared — check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {excursions.map((trip, i) => (
            <Reveal key={trip.slug} delay={i * 80}>
              <TripCard trip={trip} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Location comparison */}
      <div className="mt-16 lg:mt-20">
        <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-primary-950 mb-2">
          Two Islands, Two Different Days
        </h2>
        <p className="text-slate-600 mb-8 max-w-2xl">
          Both trips leave from Serangan with fishing and snorkeling included — the island you
          choose changes the water, the species and the snorkeling.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {excursions.map((trip) => {
            const guide = EXCURSION_GUIDES[trip.slug];
            if (!guide) return null;
            return (
              <div key={trip.slug} className="flex flex-col rounded-2xl bg-white border border-slate-100 shadow-card p-6 lg:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-600 mb-2">
                  {guide.island}
                </p>
                <h3 className="font-display text-2xl text-primary-950 mb-1">{trip.name}</h3>
                <p className="text-xs text-slate-500 mb-4">
                  {trip.durationHours}h · ${trip.priceUsd} per boat · up to {trip.maxGuestsIncluded} guests
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{guide.specialty}</p>

                <div className="mb-5">
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold text-primary-950 mb-2">
                    <Fish className="h-4 w-4 text-gold-500" /> Popular catches
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {guide.popularCatches.slice(0, 6).map((fish) => (
                      <span
                        key={fish}
                        className="rounded-full bg-primary-50 border border-primary-100 px-2.5 py-1 text-xs font-medium text-primary-800"
                      >
                        {fish}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold text-primary-950 mb-2">
                    <Waves className="h-4 w-4 text-primary-600" /> Popular snorkeling spots
                  </h4>
                  <ul className="space-y-1.5">
                    {guide.snorkelSpots.map((spot) => (
                      <li key={spot.name} className="text-sm text-slate-600">
                        <span className="font-medium text-primary-950">{spot.name}</span> — {spot.note}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-500 mb-5">
                  <span className="font-semibold text-primary-950">Best for:</span> {guide.bestFor}
                </p>

                <Link
                  href={`/excursions/${trip.slug}`}
                  className="mt-auto inline-flex items-center justify-center rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800 transition-colors"
                >
                  See the {guide.island} trip →
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
