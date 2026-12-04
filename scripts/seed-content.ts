import { readFileSync } from "fs";
import { resolve } from "path";

const envPath = resolve(__dirname, "../.env.local");
for (const line of readFileSync(envPath, "utf-8").split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const eqIdx = trimmed.indexOf("=");
  if (eqIdx > 0) process.env[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
}

const ref = (id: string) => ({ _type: "reference", _key: `ref-${id}`, _ref: id });
const slugField = (current: string) => ({ _type: "slug", current });

// Deterministic species IDs so techniques/locations can reference them.
const S = {
  mahi: "species-mahi-mahi",
  yellowfin: "species-yellowfin-tuna",
  skipjack: "species-skipjack-tuna",
  snapper: "species-red-snapper",
  grouper: "species-grouper",
  mackerel: "species-mackerel",
  gt: "species-giant-trevally",
  wahoo: "species-wahoo",
  marlin: "species-marlin",
  dogtooth: "species-dogtooth-tuna",
} as const;

const speciesDocs: Record<string, unknown>[] = [
  {
    _id: S.mahi,
    _type: "species",
    name: "Mahi Mahi",
    slug: slugField("mahi-mahi"),
    metaDescription:
      "Mahi Mahi fishing in Bali: best season, where we find dorado off Serangan, and the trolling tactics that work. Plan your charter.",
    scientificName: "Coryphaena hippurus",
    summary:
      "Fast, acrobatic and excellent on the table, Mahi Mahi (dorado) are one of Bali's most exciting offshore catches from May to October.",
    bestSeason: "May – October",
    whereFound: "Offshore drop-offs and weed lines, 5–20 km from Serangan",
    bestBait: "Rigged ballyhoo, skirted lures, live bait",
    techniques: ["Trolling", "Casting"],
    averageSize: "4–12 kg",
    recordSize: "20 kg+",
    difficulty: "Beginner",
    eatingQuality: "Excellent",
    relatedSpecies: [ref(S.yellowfin), ref(S.wahoo)],
    order: 1,
    body: `## What Mahi Mahi Are
Mahi Mahi, also called dorado or dolphinfish, are one of the fastest-growing fish in the ocean and a favourite target on Bali charters. They are brilliantly coloured, hard-fighting and genuinely good to eat, which makes them a great all-round catch for beginners and experienced anglers alike.

## When They Bite in Bali
The dry season from May through October is the most reliable window off Serangan. Warm, clear currents push baitfish and floating debris offshore, and Mahi Mahi are rarely far behind. A calm, stable week usually produces the best bite.

## How We Catch Them
Trolling is the main approach: we run skirted lures and rigged ballyhoo around current lines, weed patches and anything floating. When fish show up behind the boat, casting small lures or live bait can turn a follow into a hook-up.

## Where We Find Them
We look for temperature breaks, birds working the surface and debris lines. Most of our dorado come from the deeper water south of Bali, roughly 5–20 km out from Serangan.

## Eating and Release
Mahi Mahi are excellent on the table and we are happy to prepare your catch. Smaller fish are often released to grow; keep one for dinner and let the rest go.`,
  },
  {
    _id: S.yellowfin,
    _type: "species",
    name: "Yellowfin Tuna",
    slug: slugField("yellowfin-tuna"),
    metaDescription:
      "Yellowfin Tuna fishing in Bali: seasons, trolling and jigging tactics, and where we target tuna off Serangan. Book a charter.",
    scientificName: "Thunnus albacares",
    summary:
      "Powerful, fast and available year-round, Yellowfin Tuna are the backbone of Bali's offshore fishing, with the best action from May to October.",
    bestSeason: "Year-round, peak May – October",
    whereFound: "Deep offshore water and current lines south of Bali",
    bestBait: "Live bait, skipjack strips, skirted lures",
    techniques: ["Trolling", "Jigging", "Casting"],
    averageSize: "8–30 kg",
    recordSize: "60 kg+",
    difficulty: "Intermediate",
    eatingQuality: "Excellent",
    relatedSpecies: [ref(S.skipjack), ref(S.mahi)],
    order: 2,
    body: `## Why Yellowfin Are a Favourite
Yellowfin Tuna are strong, fast and found in Bali waters throughout the year. They are a serious sport fish and one of the best-eating species we catch, which makes them the number one target for many of our guests.

## Tuna Season in Bali
You can catch yellowfin in any month, but the dry season from May to October is the most consistent. Calm seas and strong bait concentrations around current lines get fish feeding on the surface, which is when trolling really shines.

## How We Target Tuna
We troll skirted lures and live bait along current edges and temperature breaks. When fish are deeper or holding over structure, vertical jigging and casting at surface schools are both effective. Our crew will match the approach to the conditions on the day.

## Where We Fish
The deep water south of Bali is the main ground. We work 10–30 km offshore chasing birds, bait and current lines, and adjust depth until we find fish.

## Handling Your Catch
Yellowfin are superb raw or cooked. We can prepare sashimi or grilled tuna on longer trips, or clean your catch for you to take home.`,
  },
  {
    _id: S.skipjack,
    _type: "species",
    name: "Skipjack Tuna",
    slug: slugField("skipjack-tuna"),
    metaDescription:
      "Skipjack Tuna fishing in Bali: when they run, how to catch them on light gear, and why they're a great catch for beginners.",
    scientificName: "Katsuwonus pelamis",
    summary:
      "Quick, plentiful and great fun on light tackle, Skipjack Tuna are common in the wet season and a reliable catch for families and first-timers.",
    bestSeason: "November – April",
    whereFound: "Surface schools and current edges, 3–15 km offshore",
    bestBait: "Small lures, live bait, feathers",
    techniques: ["Trolling", "Casting"],
    averageSize: "1–4 kg",
    recordSize: "8 kg",
    difficulty: "Beginner",
    eatingQuality: "Good",
    relatedSpecies: [ref(S.yellowfin), ref(S.mackerel)],
    order: 3,
    body: `## Skipjack Basics
Skipjack Tuna are smaller cousins of the yellowfin, with bold stripes and a fast, frantic fight on light tackle. They travel in big surface schools, so when you find one you usually find plenty.

## When They Show Up
Skipjack are most common through the wet season, roughly November to April, when warmer water and plenty of bait push them close to the surface. They can still turn up in the dry season, often mixing with bigger tuna.

## How We Catch Them
Light trolling lures, feathers and small live baits work well. When a school is up and feeding, casting small lures into the action is the most fun way to catch them.

## Why We Like Them
Skipjack are a great introduction to offshore fishing: they are willing biters, hard-fighting for their size, and ideal for kids or anyone who wants plenty of action rather than one big fish.

## On the Table
Skipjack are good eating when bled and handled quickly. They are also one of the best baits for the bigger tuna and marlin we chase offshore.`,
  },
  {
    _id: S.snapper,
    _type: "species",
    name: "Red Snapper",
    slug: slugField("red-snapper"),
    metaDescription:
      "Red Snapper fishing in Bali: best reefs, depth, bait and the bottom-fishing rigs we use around Serangan and southern Bali.",
    scientificName: "Lutjanus spp.",
    summary:
      "A reef favourite and excellent eating fish, Red Snapper are a solid target on bottom-fishing trips over the reefs and rubble around Bali.",
    bestSeason: "Year-round, best April – November",
    whereFound: "Reef and rubble bottom, 30–80 m",
    bestBait: "Squid, cut fish, bottom rigs",
    techniques: ["Bottom fishing"],
    averageSize: "1–5 kg",
    recordSize: "10 kg+",
    difficulty: "Beginner",
    eatingQuality: "Excellent",
    relatedSpecies: [ref(S.grouper), ref(S.mackerel)],
    order: 4,
    body: `## Red Snapper in Bali
Red Snapper are a classic reef fish and one of the most rewarding catches for anyone who enjoys bottom fishing. They are beautiful, pull hard on the way up, and are excellent to eat.

## When and Where
We catch red snapper year-round, with the most consistent action from April to November. They sit over reef, rubble and ledges in roughly 30–80 metres of water, often in the same areas as grouper.

## The Bottom-Fishing Approach
We anchor or drift over productive structure and fish squid or cut bait on strong bottom rigs. Circle hooks and a steady, patient retrieve help you connect and land fish cleanly.

## Tips for Guests
Keep the line tight, watch for the tap-tap bite, and let the crew know when you feel weight. Red snapper have tough mouths, so a firm hook-set makes a big difference.

## Eating
Red snapper is one of the best-eating fish we catch, whether grilled, fried or steamed. Keep a couple for dinner and release the smaller ones.`,
  },
  {
    _id: S.grouper,
    _type: "species",
    name: "Grouper",
    slug: slugField("grouper"),
    metaDescription:
      "Grouper fishing in Bali: reef structure, heavy bottom rigs, best season and where to target grouper around southern Bali.",
    scientificName: "Epinephelus spp.",
    summary:
      "Big-mouthed and powerful, Grouper are a prized reef catch that demand strong tackle and a quick, firm hook-set over rocky structure.",
    bestSeason: "Year-round",
    whereFound: "Reef ledges and rocky structure, 20–70 m",
    bestBait: "Live bait, squid, heavy bottom rigs",
    techniques: ["Bottom fishing", "Jigging"],
    averageSize: "2–8 kg",
    recordSize: "20 kg+",
    difficulty: "Intermediate",
    eatingQuality: "Excellent",
    relatedSpecies: [ref(S.snapper), ref(S.dogtooth)],
    order: 5,
    body: `## Grouper: The Reef Bruiser
Grouper are thick-bodied, big-mouthed fish that live tight to reef ledges and rocky structure. When one bites, the first few seconds decide the fight — you have to turn its head before it gets back into the rocks.

## Where They Live
We target grouper over ledges, bommies and rocky reef in 20–70 metres. Good marks, a bit of current and plenty of bait usually mean fish are close by.

## Tackle and Technique
Stout bottom-fishing gear, heavy leader and a firm hook-set are essential. Squid and live bait both work; a slow lift off the bottom is often what triggers a bite. On deeper drops, heavy jigs also account for plenty of grouper.

## Season and Handling
Grouper are available year-round. They are excellent eating and a great addition to the box alongside snapper. Release the bigger breeders so the reef keeps producing.

## Why It Matters
Reef fishing is only as good as the habitat, so we fish responsibly, use circle hooks where we can, and release oversized fish.`,
  },
  {
    _id: S.mackerel,
    _type: "species",
    name: "Mackerel",
    slug: slugField("mackerel"),
    metaDescription:
      "Mackerel fishing in Bali: fast, accessible and great on light gear. Learn seasons, bait and where to find them near Serangan.",
    scientificName: "Scomberomorus spp.",
    summary:
      "Fast-striking and great on light tackle, Mackerel are a reliable coastal catch and an excellent introduction to trolling in Bali.",
    bestSeason: "Year-round, best May – October",
    whereFound: "Coastal reefs and current edges, 2–15 km from shore",
    bestBait: "Small live bait, spoons, feathers",
    techniques: ["Trolling", "Casting", "Bottom fishing"],
    averageSize: "1–6 kg",
    recordSize: "15 kg+",
    difficulty: "Beginner",
    eatingQuality: "Good",
    relatedSpecies: [ref(S.skipjack), ref(S.snapper)],
    order: 6,
    body: `## Mackerel in Bali Waters
Mackerel are a coastal and nearshore staple: fast, aggressive and great fun on light tackle. They are one of the easiest fish to target on a short trip and a good confidence-builder for beginners.

## When They Bite
They are around for most of the year, with the most reliable action from May to October. Early morning is often best, when fish feed on the surface along current edges and reef drop-offs.

## How We Catch Them
Light trolling with spoons and feathers, casting small lures at surface activity, and even bottom fishing over reef all produce mackerel. When a school is up, the action can be constant.

## Where We Find Them
We look along coastal reefs and current lines 2–15 km from shore, often on the way out to the deeper offshore grounds. Birds and surface splashes are the giveaway.

## Eating and Bait Value
Mackerel are good eating when fresh, and they are also a top bait for bigger tuna, wahoo and marlin. Keep a few for the table and a few for the bait box.`,
  },
  {
    _id: S.gt,
    _type: "species",
    name: "Giant Trevally",
    slug: slugField("giant-trevally"),
    metaDescription:
      "Giant Trevally fishing in Bali: popping around Nusa Penida, heavy tackle and best season for Bali's hardest-fighting reef fish.",
    scientificName: "Caranx ignobilis",
    summary:
      "Known as the gangster of the reef, Giant Trevally are brutally strong and take surface poppers in some of Bali's most exciting fishing.",
    bestSeason: "April – November",
    whereFound: "Reef passes, bommies and current lines around Nusa Penida",
    bestBait: "Poppers, stickbaits, live bait",
    techniques: ["Popping", "Jigging", "Casting"],
    averageSize: "5–20 kg",
    recordSize: "40 kg+",
    difficulty: "Advanced",
    eatingQuality: "Good",
    relatedSpecies: [ref(S.dogtooth), ref(S.wahoo)],
    order: 7,
    body: `## The Gangster of the Reef
Giant Trevally, or GT, have a reputation for a reason. They are powerful, aggressive and will smash a surface lure with real violence. Land one and you will remember it.

## Where We Chase Them
The reef passes and current lines around Nusa Penida are our main GT ground. Fish sit tight to structure and wait for bait to sweep past, so finding current is half the battle.

## Popping and Jigging
Surface popping is the classic GT approach: cast a popper over the reef and work it back with a loud, splashing retrieve. When fish are deeper, heavy jigs and live bait also work.

## Tackle for the Job
GT fishing is not light-tackle work. You need a strong rod, a high-drag reel and heavy leader to stop a fish from reaching the reef. Our crew will set you up and coach the fight.

## Ethics
We strongly encourage catch-and-release for GT. They are slow-growing and important to the reef, and a quick photo before release keeps the fishery healthy.`,
  },
  {
    _id: S.wahoo,
    _type: "species",
    name: "Wahoo",
    slug: slugField("wahoo"),
    metaDescription:
      "Wahoo fishing in Bali: high-speed trolling, best season, and where we find these fast offshore predators off Serangan.",
    scientificName: "Acanthocybium solandri",
    summary:
      "One of the ocean's fastest predators, Wahoo are a thrilling trolling target with razor teeth, blistering runs and excellent eating quality.",
    bestSeason: "May – November",
    whereFound: "Deep drop-offs and current lines offshore",
    bestBait: "High-speed trolling lures, live bait",
    techniques: ["Trolling"],
    averageSize: "6–18 kg",
    recordSize: "30 kg+",
    difficulty: "Intermediate",
    eatingQuality: "Excellent",
    relatedSpecies: [ref(S.mahi), ref(S.gt)],
    order: 8,
    body: `## Wahoo: Speed and Teeth
Wahoo are built for speed. Long, sleek and armed with razor-sharp teeth, they hit trolled lures at incredible pace and are one of the most exciting fish to hook offshore.

## When They Run
The best wahoo fishing in Bali is from May to November. They patrol deep drop-offs and current lines, often alone or in small packs, hunting baitfish near the surface.

## High-Speed Trolling
We target wahoo with high-speed trolling lures and wire or heavy leader to handle their teeth. Long, fast runs are normal, and the strike alone is worth the trip.

## Handling Wahoo
Their teeth demand care, so the crew handles every fish with gloves and pliers. Wahoo are outstanding on the table — firm, mild and versatile.

## Where We Find Them
Look for clean blue water, current edges and temperature breaks. The deep water south of Bali and around the Nusa islands are both productive.`,
  },
  {
    _id: S.marlin,
    _type: "species",
    name: "Marlin",
    slug: slugField("marlin"),
    metaDescription:
      "Marlin fishing in Bali: season, trolling tactics and our catch-and-release approach for blue and black marlin off Bali.",
    scientificName: "Makaira spp.",
    summary:
      "Bali's ultimate offshore prize, Marlin are rare but real — a bucket-list catch that we target with strict catch-and-release ethics.",
    bestSeason: "October – March",
    whereFound: "Deep offshore water, 20–40 km south of Bali",
    bestBait: "Large skirted lures, live bait",
    techniques: ["Trolling"],
    averageSize: "40–100 kg",
    recordSize: "200 kg+",
    difficulty: "Advanced",
    eatingQuality: "Catch and release",
    relatedSpecies: [ref(S.yellowfin), ref(S.wahoo)],
    order: 9,
    body: `## Marlin in Bali
Marlin are the pinnacle of offshore fishing in Bali. They are not an everyday catch, but the season and the deep water south of the island give serious anglers a genuine shot at a bucket-list fish.

## Season and Conditions
The best window is roughly October to March, when warm currents and bait concentrations bring marlin into range. Calm, stable weather and clean blue water are what we look for.

## How We Target Marlin
We troll large skirted lures and live bait along current lines and temperature breaks, often well offshore. It is a waiting game, but the gear is always ready.

## Catch and Release
Marlin are released on our trips. These are slow-growing, fragile fish, and releasing them is the right thing to do. We take photos and measurements quickly, then let them go.

## Realistic Expectations
A marlin is never guaranteed. We will always target them when conditions suit, but most trips focus on tuna, wahoo and mahi mahi — and a marlin is the bonus that makes a great day unforgettable.`,
  },
  {
    _id: S.dogtooth,
    _type: "species",
    name: "Dogtooth Tuna",
    slug: slugField("dogtooth-tuna"),
    metaDescription:
      "Dogtooth Tuna fishing in Bali: deep jigging around Nusa Penida, heavy tackle and the best season for this underrated species.",
    scientificName: "Gymnosarda unicolor",
    summary:
      "An underrated deep-reef powerhouse, Dogtooth Tuna are targeted with heavy jigs around Nusa Penida and are a serious test of angler and gear.",
    bestSeason: "Year-round, best April – October",
    whereFound: "Deep reef drop-offs around Nusa Penida, 60–200 m",
    bestBait: "Heavy jigs, live bait",
    techniques: ["Jigging"],
    averageSize: "5–25 kg",
    recordSize: "50 kg+",
    difficulty: "Advanced",
    eatingQuality: "Good",
    relatedSpecies: [ref(S.gt), ref(S.yellowfin)],
    order: 10,
    body: `## The Underdog of the Deep Reef
Dogtooth Tuna are not as famous as their yellowfin cousins, but among serious anglers they have a cult following. They are tough, deep-dwelling and pull far harder than their size suggests.

## Where They Live
We target dogtooth over deep reef drop-offs around Nusa Penida, often in 60–200 metres of water. They hold close to structure, so marking fish and dropping accurately is key.

## Heavy Jigging
This is vertical jigging at its most demanding: heavy jigs, strong braid and a reel with plenty of drag. The bite often comes on the drop or just off the bottom, and the first run is brutal.

## Season
Dogtooth are available year-round, with the most consistent action from April to October when conditions allow us to fish the deeper drops comfortably.

## Handling
These fish are released unless a guest wants one for the table. They are good eating but slow-growing, so we encourage release to keep the deep-reef fishery healthy.`,
  },
];

const techniqueDocs: Record<string, unknown>[] = [
  {
    _id: "technique-trolling",
    _type: "technique",
    name: "Trolling",
    slug: slugField("trolling"),
    metaDescription:
      "Trolling in Bali: how we run lures and live bait for tuna, mahi mahi, wahoo and marlin. Gear, speed and best season explained.",
    summary:
      "Trolling is our bread-and-butter offshore technique — covering water with lures and bait to find tuna, mahi mahi, wahoo and marlin.",
    bestFor: "Mahi Mahi, Yellowfin Tuna, Wahoo, Marlin",
    skillLevel: "Beginner",
    equipmentNeeded:
      "Conventional reels, 30–50 lb line, skirted lures, rigged ballyhoo, outriggers and a fighting belt.",
    bestSeason: "May – November",
    relatedSpecies: [ref(S.mahi), ref(S.yellowfin), ref(S.wahoo), ref(S.marlin)],
    order: 1,
    body: `## What Trolling Is
Trolling means dragging lures or baits behind a moving boat. It is the most efficient way to cover offshore water, find fish and keep lines in the strike zone all day.

## Why We Use It
Offshore fish like tuna, wahoo and mahi mahi roam over huge areas, so trolling lets us search current lines, temperature breaks and bird activity until we find them. It is also a relaxed technique for guests — the boat does the work.

## The Spread
We run a spread of skirted lures and rigged ballyhoo at different distances behind the boat, often with outriggers. The variety of sizes and colours helps us match what the fish are feeding on.

## Speed and Conditions
Trolling speed changes with the target: slower for mahi mahi, faster for wahoo and marlin. Calm seas and clean blue water make it easier to spot the signs that fish are around.

## Who It Suits
Trolling is beginner-friendly and a great way to start offshore fishing, but it also produces serious fish for experienced anglers.`,
  },
  {
    _id: "technique-bottom-fishing",
    _type: "technique",
    name: "Bottom Fishing",
    slug: slugField("bottom-fishing"),
    metaDescription:
      "Bottom fishing in Bali: rigs, bait and depth for snapper, grouper and mackerel over the reefs around Serangan and southern Bali.",
    summary:
      "Bottom fishing puts bait right on the reef for snapper, grouper and mackerel — a patient, productive technique for reef species.",
    bestFor: "Red Snapper, Grouper, Mackerel",
    skillLevel: "Beginner",
    equipmentNeeded:
      "Strong bottom-fishing rod and reel, 30–50 lb braid, circle hooks, sinkers, squid and cut bait.",
    bestSeason: "Year-round",
    relatedSpecies: [ref(S.snapper), ref(S.grouper), ref(S.mackerel)],
    order: 2,
    body: `## What Bottom Fishing Is
Bottom fishing targets fish that live on or near the reef. We drop bait to the seabed, keep it there and wait for snapper, grouper and other reef species to bite.

## Rigs and Bait
We use strong bottom rigs with circle hooks, sinkers and fresh bait such as squid or cut fish. The idea is to present bait naturally on the bottom and make it easy for a fish to take.

## Finding the Fish
Good marks, reef ledges and rocky structure are where bottom fishing works best. We drift or anchor over productive ground and adjust depth until we are on the fish.

## Technique
Keep the line tight, feel for the bite and set the hook firmly. Reef fish have tough mouths and will head straight back into structure, so a steady, confident retrieve matters.

## Who It Suits
Bottom fishing is beginner-friendly and a great way to keep everyone involved. It is also a welcome change of pace when offshore trolling is quiet.`,
  },
  {
    _id: "technique-jigging",
    _type: "technique",
    name: "Jigging",
    slug: slugField("jigging"),
    metaDescription:
      "Jigging in Bali: vertical jigging for dogtooth tuna, giant trevally and yellowfin. Gear, depths and best season explained.",
    summary:
      "Vertical jigging is an active, physical technique for dogtooth tuna, giant trevally and yellowfin holding over deep structure.",
    bestFor: "Dogtooth Tuna, Giant Trevally, Yellowfin Tuna",
    skillLevel: "Intermediate",
    equipmentNeeded:
      "Jigging rod, overhead or spinning reel with high drag, 40–80 lb braid, 60–200 g vertical jigs.",
    bestSeason: "April – October",
    relatedSpecies: [ref(S.dogtooth), ref(S.gt), ref(S.yellowfin)],
    order: 3,
    body: `## What Jigging Is
Jigging is a vertical technique: we drop a metal jig to the bottom or a marked depth, then work it back with sharp lifts and pauses. It imitates a wounded baitfish and triggers aggressive strikes.

## What We Target
Around Bali, jigging is best for dogtooth tuna, giant trevally and yellowfin holding over deep reef and drop-offs. It is one of the most physical and rewarding styles of fishing.

## Gear
You need a dedicated jigging rod, a reel with strong drag and heavy braid, plus a range of jig weights. The crew will match the jig to the depth and current.

## Technique and Safety
The strike often comes on the drop or as the jig flutters. Keep the rod loaded, be ready for a violent first run, and follow the crew's guidance on the retrieve and fish handling.

## Who It Suits
Jigging is more demanding than trolling or bottom fishing, but it is suitable for anyone reasonably fit who wants an active, hands-on session on the reef.`,
  },
  {
    _id: "technique-popping",
    _type: "technique",
    name: "Popping",
    slug: slugField("popping"),
    metaDescription:
      "Popping for Giant Trevally in Bali: surface lures, heavy spinning gear, best season and the reef passes around Nusa Penida.",
    summary:
      "Popping is surface fishing at its most explosive — casting chuggers and stickbaits for Giant Trevally over Bali's reef passes.",
    bestFor: "Giant Trevally, Dogtooth Tuna",
    skillLevel: "Advanced",
    equipmentNeeded:
      "Heavy spinning rod, 8000–14000 size reel, 60–100 lb braid, heavy leader, poppers and stickbaits.",
    bestSeason: "April – November",
    relatedSpecies: [ref(S.gt), ref(S.dogtooth)],
    order: 4,
    body: `## What Popping Is
Popping is casting surface lures — poppers and stickbaits — and working them back with splashes and pauses to provoke a strike. It is the most visual and exciting way to fish the reef.

## The Target
Giant Trevally are the headline species for popping in Bali. They ambush bait around reef passes and current lines and will annihilate a well-worked surface lure.

## Gear and Casting
This is heavy tackle: a strong spinning rod, a large high-drag reel, heavy braid and a tough leader. Accurate casting into current and around structure is what gets bites.

## The Strike
Watching a GT chase and smash a popper is the reason anglers travel for this technique. Stay focused, keep the rod loaded and be ready for a powerful, head-shaking run.

## Ethics
We release most GT caught on poppers. Quick photos, proper handling and a healthy release keep these reef populations strong.`,
  },
  {
    _id: "technique-casting",
    _type: "technique",
    name: "Casting",
    slug: slugField("casting"),
    metaDescription:
      "Casting in Bali: light tackle for giant trevally, mackerel and skipjack. Lures, live bait and where casting works best.",
    summary:
      "Casting is the hands-on way to fish — light lures and live bait at surface activity for trevally, mackerel and skipjack.",
    bestFor: "Giant Trevally, Mackerel, Skipjack Tuna",
    skillLevel: "Intermediate",
    equipmentNeeded:
      "Spinning or baitcasting rod, 3000–8000 reel, 20–50 lb braid, spoons, small poppers and live-bait hooks.",
    bestSeason: "Year-round",
    relatedSpecies: [ref(S.gt), ref(S.mackerel), ref(S.skipjack)],
    order: 5,
    body: `## What Casting Is
Casting puts a lure or bait exactly where you want it. Whether we are throwing at surface-feeding tuna or working a lure along the reef edge, casting is the most direct, engaging style of fishing.

## What We Catch
Casting works for giant trevally around structure, mackerel and skipjack when they are up on the surface, and a range of reef fish along the edges. It is a versatile technique.

## Gear
Light to medium spinning gear covers most casting situations. We match the rod and line to the target — lighter for skipjack and mackerel, heavier for trevally around the reef.

## Technique
Read the water, cast past the activity and retrieve with purpose. Vary speed and pauses until you find what triggers a bite. When fish are feeding hard, casting is non-stop action.

## Who It Suits
Casting is ideal for guests who want to be actively involved and is a great complement to trolling on the way out and back.`,
  },
];

const locationDocs: Record<string, unknown>[] = [
  {
    _id: "location-serangan",
    _type: "fishingLocation",
    name: "Serangan Harbour",
    slug: slugField("serangan"),
    metaDescription:
      "Fishing from Serangan Harbour, Bali: departure point, species, season and why it's the best launch point for South Bali charters.",
    summary:
      "Our home port and the best launch point for South Bali fishing — quick access to deep water and a short run to the offshore grounds.",
    region: "South Bali",
    distanceFromHarbor: "Departure point in Denpasar (0 min)",
    bestSpecies: [ref(S.yellowfin), ref(S.mahi), ref(S.mackerel)],
    bestSeason: "May – October",
    waterDepth: "20–200 m",
    boatAccess: "Easy",
    order: 1,
    body: `## Why Serangan
Serangan is our home port and, in our opinion, the best place to start a fishing charter in South Bali. It sits close to deep water, so you spend less time running and more time fishing.

## The Fishing
From Serangan we can reach offshore current lines for tuna, mahi mahi and wahoo, plus nearshore reefs for mackerel and snapper. The variety makes it a great base for half-day and full-day trips.

## Season
The dry season from May to October is the most reliable, with calm seas and good offshore action. The wet season still produces fish, but weather windows matter more.

## Access
Serangan is easy to reach from most South Bali hotels and villas, and we offer pickup. The harbor itself is a straightforward launch with quick access to open water.

## A Local Tip
Early departures usually beat the afternoon wind and give you first light on the fishing grounds — often the best bite of the day.`,
  },
  {
    _id: "location-nusa-penida",
    _type: "fishingLocation",
    name: "Nusa Penida",
    slug: slugField("nusa-penida"),
    metaDescription:
      "Nusa Penida fishing charter: reef passes, currents and species like GT, dogtooth, wahoo and marlin. Best season and boat access.",
    summary:
      "The Nusa Penida area offers dramatic reef passes, strong currents and some of Bali's most exciting fishing for GT, dogtooth and wahoo.",
    region: "Nusa Islands",
    distanceFromHarbor: "~45–60 min by boat from Serangan",
    bestSpecies: [ref(S.marlin), ref(S.wahoo), ref(S.gt), ref(S.dogtooth)],
    bestSeason: "April – November",
    waterDepth: "40–200 m",
    boatAccess: "Moderate",
    order: 2,
    body: `## Why Nusa Penida
The waters around Nusa Penida are some of the most dramatic in Bali. Strong currents, deep drop-offs and reef passes create a rich feeding ground for big predatory fish.

## What You Can Catch
This is prime ground for giant trevally, dogtooth tuna, wahoo and marlin. The variety and the size of the fish make it a favourite for experienced anglers.

## Conditions
Currents here can be strong, so we pick our days carefully. A moderate level of boat access means conditions dictate where and when we fish the passes.

## Best Season
April to November is the most consistent window, when the dry season brings calmer seas and clean blue water.

## The Experience
A trip to Nusa Penida is a full-day adventure: a longer run, spectacular scenery and the chance at a serious fish. It is not a guarantee, but it is always memorable.`,
  },
  {
    _id: "location-benoa",
    _type: "fishingLocation",
    name: "Benoa Harbour",
    slug: slugField("benoa"),
    metaDescription:
      "Benoa Harbour fishing in Bali: species, season and how it compares to Serangan for charters, with easy access to offshore grounds.",
    summary:
      "Benoa is Bali's busiest harbor, with easy access to offshore grounds for tuna, mahi mahi and wahoo, and a comfortable run from the south.",
    region: "South Bali",
    distanceFromHarbor: "~15 min by boat from Serangan",
    bestSpecies: [ref(S.yellowfin), ref(S.wahoo), ref(S.mahi)],
    bestSeason: "May – October",
    waterDepth: "15–120 m",
    boatAccess: "Easy",
    order: 3,
    body: `## Benoa at a Glance
Benoa Harbour is the busiest harbor in Bali and a common departure point for watersports and boat trips. It also offers quick access to the offshore fishing grounds south of the island.

## The Fishing
From Benoa we target yellowfin tuna, wahoo and mahi mahi along current lines and drop-offs, with nearshore options for smaller species. It is a convenient base for guests staying in the south.

## Season
The dry season from May to October is the most productive and comfortable time to fish out of Benoa.

## Access
Boat access is easy, making Benoa a good option for half-day trips or when you want a shorter run to the fishing grounds.

## Serangan vs Benoa
Both are solid departure points. Serangan tends to be quieter and closer to the deep water we prefer, which is why it is our home port.`,
  },
  {
    _id: "location-uluwatu",
    _type: "fishingLocation",
    name: "Uluwatu",
    slug: slugField("uluwatu"),
    metaDescription:
      "Uluwatu fishing in Bali: marlin, tuna and wahoo in deep water off the Bukit. Best season, depth and access for charters.",
    summary:
      "Off the Bukit Peninsula, Uluwatu offers deep water and strong offshore action for tuna, wahoo and the chance of a marlin.",
    region: "Bukit Peninsula",
    distanceFromHarbor: "~30–45 min by boat from Serangan",
    bestSpecies: [ref(S.yellowfin), ref(S.marlin), ref(S.wahoo)],
    bestSeason: "May – November",
    waterDepth: "50–300 m",
    boatAccess: "Moderate",
    order: 4,
    body: `## Deep Water Off Uluwatu
The water off Uluwatu drops away quickly, which puts you in deep offshore territory within a short run. That makes it a strong option for pelagic species.

## What You Can Catch
Yellowfin tuna, wahoo and marlin are the headline targets here. The deep water and current edges create good conditions for trolling and the chance at a big fish.

## Season and Conditions
May to November is the best window. Swell and wind can be more exposed on the Bukit side, so we watch the forecast closely and choose our days.

## Access
Boat access is moderate — conditions and swell can affect the run and the fishing. When it lines up, though, Uluwatu produces memorable offshore days.

## A Note on Expectations
Offshore fishing is never guaranteed. We target the best available water and let the conditions guide the day.`,
  },
  {
    _id: "location-sanur",
    _type: "fishingLocation",
    name: "Sanur",
    slug: slugField("sanur"),
    metaDescription:
      "Sanur fishing in Bali: calm inshore reefs for mackerel, snapper and grouper. Best season, depth and easy boat access for families.",
    summary:
      "Sanur's calm inshore reefs are ideal for mackerel, snapper and grouper — a comfortable, family-friendly option close to the coast.",
    region: "East Denpasar",
    distanceFromHarbor: "~20 min by boat from Serangan",
    bestSpecies: [ref(S.mackerel), ref(S.snapper), ref(S.grouper)],
    bestSeason: "Year-round",
    waterDepth: "10–60 m",
    boatAccess: "Easy",
    order: 5,
    body: `## Sanur's Inshore Reefs
Sanur is known for calm water and easy access to the reef. For fishing, that means comfortable inshore trips targeting mackerel, snapper and grouper over relatively shallow ground.

## The Fishing
Bottom fishing and light casting work well here. It is a good option for families, beginners and anyone who wants a relaxed day on the water close to the coast.

## Season
Fishing is possible year-round, with calmer conditions and easier trips during the dry season.

## Access
Boat access is easy, and the protected water makes Sanur a comfortable choice when the offshore forecast is marginal.

## Who It Suits
If you want a gentle introduction to fishing or a shorter trip with plenty of action, Sanur's reefs are a great fit.`,
  },
];

const reportDocs: Record<string, unknown>[] = [
  {
    _id: "fishingReport-2026-09-20-full-day",
    _type: "fishingReport",
    title: "Late-September Full Day: Tuna and Mahi Mahi Offshore",
    slug: slugField("late-september-full-day-tuna-mahi-mahi"),
    metaDescription:
      "Fishing report from a late-September full-day charter out of Serangan: yellowfin tuna and mahi mahi on the troll in calm conditions.",
    reportDate: "2026-09-20",
    tripType: "Full Day",
    weather: "Calm, clear skies, light breeze",
    waterConditions: "Clean blue water, small swell",
    waterTemp: "28°C",
    guestCount: 4,
    highlights:
      "A steady morning troll produced yellowfin tuna and mahi mahi, with birds working the current line most of the day.",
    catches: [
      { _key: "catch-1", species: "Yellowfin Tuna", count: 5, technique: "Trolling" },
      { _key: "catch-2", species: "Mahi Mahi", count: 2, technique: "Trolling" },
    ],
    status: "published",
    body: `## Trip Summary
A calm late-September day with clean blue water and a light breeze. We left Serangan at first light and headed south to the current line where birds had been working the previous day.

## The Fishing
The troll came alive mid-morning. We picked up yellowfin tuna steadily on skirted lures and rigged ballyhoo, then found a small patch of mahi mahi around a debris line. The crew kept the spread working and the guests stayed busy.

## Conditions
Seas were calm with a small swell and water around 28°C. Light wind kept the boat comfortable all day.

## Takeaway
When the birds and current line up, the offshore bite can be very consistent. Calm dry-season days like this are ideal for mixed bags of tuna and mahi mahi.`,
  },
  {
    _id: "fishingReport-2026-09-12-half-day",
    _type: "fishingReport",
    title: "Half Day Mixed Bag on the Reef",
    slug: slugField("half-day-mixed-bag-reef-september"),
    metaDescription:
      "Half-day fishing report from Serangan: skipjack, mackerel and red snapper on a relaxed reef trip, ideal for beginners and families.",
    reportDate: "2026-09-12",
    tripType: "Half Day",
    weather: "Sunny, light wind",
    waterConditions: "Calm inshore, slight chop offshore",
    waterTemp: "27°C",
    guestCount: 3,
    highlights:
      "Plenty of action on light tackle — skipjack and mackerel on the troll, then red snapper on the reef.",
    catches: [
      { _key: "catch-1", species: "Skipjack Tuna", count: 8, technique: "Trolling" },
      { _key: "catch-2", species: "Mackerel", count: 4, technique: "Casting" },
      { _key: "catch-3", species: "Red Snapper", count: 3, technique: "Bottom fishing" },
    ],
    status: "published",
    body: `## Trip Summary
A relaxed half-day trip for a small group, perfect for a first taste of Bali fishing. We started with a short troll and finished over the reef.

## The Fishing
Skipjack and mackerel kept the rods bent on light tackle, which was great fun for everyone on board. We then moved to the reef and picked up red snapper on the bottom.

## Conditions
Sunny with light wind and calm water close to shore. The offshore chop was manageable and the guests were comfortable throughout.

## Takeaway
Half-day trips are a great way to get real action without a full day on the water. Light tackle and a mixed approach keep everyone involved.`,
  },
  {
    _id: "fishingReport-2026-08-30-nusa-penida",
    _type: "fishingReport",
    title: "Nusa Penida: Giant Trevally on the Poppers",
    slug: slugField("nusa-penida-giant-trevally-poppers"),
    metaDescription:
      "Fishing report from a Nusa Penida full-day charter: giant trevally on surface poppers, plus a dogtooth tuna on the jig.",
    reportDate: "2026-08-30",
    tripType: "Full Day",
    weather: "Partly cloudy, moderate breeze",
    waterConditions: "Strong current, clean water",
    waterTemp: "27°C",
    guestCount: 2,
    highlights:
      "An explosive session on the poppers at the reef passes, with two giant trevally landed and released, plus a dogtooth on the jig.",
    catches: [
      { _key: "catch-1", species: "Giant Trevally", count: 2, technique: "Popping" },
      { _key: "catch-2", species: "Dogtooth Tuna", count: 1, technique: "Jigging" },
    ],
    status: "published",
    body: `## Trip Summary
A full-day run to Nusa Penida for two experienced anglers chasing surface action. The currents were strong, which is exactly what we wanted around the passes.

## The Fishing
The poppers did the damage. Both giant trevally smashed surface lures near the reef edge and were released after quick photos. When the surface bite slowed, a drop with heavy jigs produced a dogtooth tuna.

## Conditions
Moderate breeze and strong current kept us working the edges of the pass rather than the open side. Clean water and good bait activity gave us confidence.

## Takeaway
GT fishing rewards patience and accurate casting. When the current is pushing and bait is around, the reef passes around Nusa Penida are hard to beat.`,
  },
  {
    _id: "fishingReport-2026-08-22-sunset",
    _type: "fishingReport",
    title: "Sunset Trip: Mackerel and Snapper to Finish the Day",
    slug: slugField("sunset-trip-mackerel-snapper"),
    metaDescription:
      "Sunset fishing report from Serangan: mackerel on light tackle and red snapper on the reef, with a calm evening on the water.",
    reportDate: "2026-08-22",
    tripType: "Sunset",
    weather: "Clear, calm evening",
    waterConditions: "Smooth inshore",
    waterTemp: "28°C",
    guestCount: 4,
    highlights:
      "A calm sunset trip with steady mackerel action and a few red snapper on the reef as the light faded.",
    catches: [
      { _key: "catch-1", species: "Mackerel", count: 6, technique: "Casting" },
      { _key: "catch-2", species: "Red Snapper", count: 2, technique: "Bottom fishing" },
    ],
    status: "published",
    body: `## Trip Summary
A sunset trip with a small group looking for a relaxed evening on the water. The sea was smooth and the light was beautiful.

## The Fishing
Light casting produced steady mackerel action, and we finished over the reef with a couple of red snapper as the sun went down.

## Conditions
Clear skies and calm inshore water made for a comfortable trip. The evening breeze was light and the guests stayed out on deck the whole time.

## Takeaway
Sunset trips are a great option if you want fishing without an early start. The action is often relaxed but steady, and the scenery is a bonus.`,
  },
];

async function main() {
  const { writeClient } = await import("../src/sanity/client");
  const wc = writeClient as any;

  // Pass 1: create species without cross-references (references must already
  // exist, and some species reference each other in both directions).
  console.log("Seeding species...");
  const speciesRefs: { id: string; relatedSpecies: unknown }[] = [];
  for (const doc of speciesDocs) {
    const { relatedSpecies, ...base } = doc as any;
    speciesRefs.push({ id: doc._id as string, relatedSpecies });
    const result = await wc.createIfNotExists(base);
    console.log(`  ✓ ${result._id}`);
  }

  // Pass 2: now that every species exists, link related species.
  console.log("\nLinking related species...");
  for (const { id, relatedSpecies } of speciesRefs) {
    if (relatedSpecies) {
      await wc.patch(id).set({ relatedSpecies }).commit();
      console.log(`  ✓ ${id}`);
    }
  }

  const groups: { name: string; docs: Record<string, unknown>[] }[] = [
    { name: "techniques", docs: techniqueDocs },
    { name: "locations", docs: locationDocs },
    { name: "fishing reports", docs: reportDocs },
  ];

  for (const group of groups) {
    console.log(`\nSeeding ${group.name}...`);
    for (const doc of group.docs) {
      const result = await wc.createIfNotExists(doc);
      console.log(`  ✓ ${result._id}`);
    }
  }

  console.log("\nDone.");
}

main().catch((e) => {
  console.error("FAILED:", e);
  process.exit(1);
});
