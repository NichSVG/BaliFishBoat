import type { TripPackage } from "@/types/charter";

/**
 * Trips classified as excursions (fishing + snorkeling island trips) rather
 * than standard fishing charters. Add new excursion slugs here.
 */
export const EXCURSION_SLUGS = ["nusa-penida-snorkeling", "nusa-lembongan-snorkeling"] as const;

export function isExcursion(slug: string): boolean {
  return (EXCURSION_SLUGS as readonly string[]).includes(slug);
}

/** Split a mixed trip list into standard fishing trips and excursions. */
export function splitTrips(trips: TripPackage[]) {
  return {
    fishingTrips: trips.filter((trip) => !isExcursion(trip.slug)),
    excursions: trips.filter((trip) => isExcursion(trip.slug)),
  };
}

/**
 * "NEW!" highlight window — shown for 30 days after launch, then disappears.
 * Times are in Bali (WITA, UTC+8).
 */
export const EXCURSION_LAUNCHED_AT = new Date("2026-12-13T00:00:00+08:00");
export const EXCURSION_NEW_FOR_DAYS = 30;

export function isExcursionNew(now: Date = new Date()): boolean {
  const elapsedMs = now.getTime() - EXCURSION_LAUNCHED_AT.getTime();
  const windowMs = EXCURSION_NEW_FOR_DAYS * 24 * 60 * 60 * 1000;
  return elapsedMs >= 0 && elapsedMs < windowMs;
}
