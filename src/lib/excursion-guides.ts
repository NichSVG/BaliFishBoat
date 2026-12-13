/**
 * Location-specific content for each excursion. Keep facts general and
 * seasonal ("commonly", "in season") rather than promising specific catches.
 */
export interface SnorkelSpot {
  name: string;
  note: string;
}

export interface ExcursionGuide {
  island: string;
  specialty: string;
  bestFor: string;
  popularCatches: string[];
  snorkelSpots: SnorkelSpot[];
  marineLife: string[];
}

export const EXCURSION_GUIDES: Record<string, ExcursionGuide> = {
  "nusa-penida-snorkeling": {
    island: "Nusa Penida",
    specialty:
      "Nusa Penida is the adventurous side of the Nusa Islands — steep drop-offs, pinnacles and strong currents. It is best known for GT popping and deep jigging, with dogtooth tuna, yellowfin tuna and wahoo in the mix. The same dramatic coastline hides manta-ray cleaning stations and clear coral bays for snorkeling.",
    bestFor: "Experienced anglers and adventurous snorkelers",
    popularCatches: [
      "Giant Trevally (GT)",
      "Dogtooth Tuna",
      "Yellowfin Tuna",
      "Mahi Mahi",
      "Wahoo",
      "Barracuda",
      "Amberjack",
      "Grouper",
    ],
    snorkelSpots: [
      { name: "Manta Point (Batu Lumbung)", note: "A cleaning station where manta rays cruise the shallows." },
      { name: "Crystal Bay", note: "Clear water and coral gardens; mola mola pass through in season." },
      { name: "Gamat Bay", note: "A sheltered bay with calm, clear water for easy snorkeling." },
      { name: "Toyapakeh Wall", note: "A coral wall with hard and soft corals and plenty of reef fish." },
      { name: "Malibu Point", note: "A reef point known for coral cover and marine life." },
    ],
    marineLife: [
      "Manta rays",
      "Mola mola (Jul–Oct)",
      "Sea turtles",
      "Reef fish",
      "Hard & soft corals",
    ],
  },
  "nusa-lembongan-snorkeling": {
    island: "Nusa Lembongan",
    specialty:
      "Nusa Lembongan is the calmer, reef-focused day. Fishing is built around the Lembongan Strait, reef edges and channel drop-offs — lighter tackle, reef species and the occasional pelagic. The island is fringed by coral reefs and mangroves, making it the easier snorkeling option for families and first-timers.",
    bestFor: "Families, beginners and relaxed snorkelers",
    popularCatches: [
      "Giant Trevally",
      "Yellowfin Tuna",
      "Skipjack Tuna",
      "Mahi Mahi",
      "Red Snapper",
      "Grouper",
      "Mackerel",
      "Barracuda",
    ],
    snorkelSpots: [
      { name: "Mangrove Point", note: "Shallow coral reef fringed by mangroves — a calm, popular snorkel stop." },
      { name: "Blue Corner", note: "A coral slope with strong fish life and clear water." },
      { name: "Mushroom Bay", note: "A white-sand bay with gentle reef snorkeling." },
      { name: "Jungutbatu Reef", note: "House reef with turtles, reef fish and coral heads." },
      { name: "Manta Point", note: "The nearby manta cleaning station, weather permitting." },
    ],
    marineLife: [
      "Sea turtles",
      "Reef fish",
      "Manta rays (seasonal)",
      "Mola mola (seasonal)",
      "Coral gardens",
    ],
  },
};
