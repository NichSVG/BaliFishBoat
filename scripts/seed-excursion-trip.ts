import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";

// Load .env.local
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

const projectId = "ovq3kfp8";
const dataset = "production";
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error("Set SANITY_API_TOKEN environment variable");
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion: "2026-07-07", useCdn: false, token });

const TRIP_SLUGS = ["nusa-penida-snorkeling", "nusa-lembongan-snorkeling"];

async function seedExcursions() {
  const seedPath = path.join(__dirname, "..", "charter-seed-data.json");
  const data = JSON.parse(fs.readFileSync(seedPath, "utf-8"));

  for (const slug of TRIP_SLUGS) {
    const trip = data.tripPackages.find((t: { slug: string }) => t.slug === slug);
    if (!trip) {
      console.error(`Trip "${slug}" not found in charter-seed-data.json`);
      process.exit(1);
    }

    console.log(`Upserting "${trip.name}"...`);

    await client.createOrReplace({
      _id: `trip-${trip.slug}`,
      _type: "tripPackage",
      name: trip.name,
      slug: { _type: "slug", current: trip.slug },
      durationHours: trip.durationHours,
      startTime: trip.startTime,
      bookingType: trip.bookingType,
      maxGuestsIncluded: trip.maxGuestsIncluded,
      ...(trip.minGuests ? { minGuests: trip.minGuests } : {}),
      ...(trip.extraGuestPriceUsd ? { extraGuestPriceUsd: trip.extraGuestPriceUsd } : {}),
      priceUsd: trip.priceUsd,
      pricingUnit: trip.pricingUnit,
      includes: trip.includes ?? data.includedAsStandard,
      description: trip.description,
    });

    console.log(`  ✓ ${trip.name}`);
  }

  console.log("Done! Excursions are live in Sanity.");
}

seedExcursions().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
