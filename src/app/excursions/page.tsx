import type { Metadata } from "next";
import Link from "next/link";
import { Fish, Waves, MapPin } from "lucide-react";
import TripCard from "@/components/TripCard";
import Reveal from "@/components/Reveal";
import { getTripPackages } from "@/lib/data";
import { splitTrips, isExcursionNew } from "@/lib/trip-categories";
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

      {/* What makes an excursion different */}
      <div className="mt-16 lg:mt-20">
        <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-primary-950 mb-6">
          More Than a Fishing Trip
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Fish,
              title: "Fish the drop-offs",
              desc: "Troll and bottom-fish the deep water around Nusa Penida for tuna, mahi mahi and trevally.",
            },
            {
              icon: Waves,
              title: "Snorkel the reefs",
              desc: "Anchor over clear reef and swim with the snorkeling gear and guide included in the trip.",
            },
            {
              icon: MapPin,
              title: "Island crossing",
              desc: "The full day is built around the crossing to Nusa Penida and Nusa Lembongan — hotel pickup included.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-white border border-slate-100 shadow-card p-6">
              <div className="w-12 h-12 rounded-full bg-seafoam-100 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-primary-700" />
              </div>
              <h3 className="font-semibold text-primary-950 mb-1">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
