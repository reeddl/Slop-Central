import type { BowlData } from "./bowl-types";

/**
 * Reed's two launch bowls. The site shows these, read-only, whenever no
 * database is connected (local dev without Postgres, preview deploys), and
 * `npx prisma db seed` copies them into a fresh database as published bowls
 * that can then be edited from the kitchen.
 *
 * Ingredients and amounts come from Reed's own versions: his Korean beef
 * marinade, and his beef and sweet potato skillet (his "slop bowl").
 */
type SampleBowl = Omit<
  BowlData,
  "id" | "status" | "createdAt" | "updatedAt" | "photoUrl" | "submittedBy" | "rejectionReason"
>;

export const SAMPLE_BOWLS: SampleBowl[] = [
  {
    slug: "korean-beef-rice-bowl",
    title: "Korean Beef Rice Bowl",
    tagline: "Sweet, garlicky ground beef over rice, with broccoli to keep it honest.",
    baseName: "White rice",
    baseDetails: "Cooked white rice",
    proteinName: "Korean ground beef",
    proteinDetails:
      "1 lb ground beef (90/10 or 93/7)\n3 tbsp garlic and ginger\n1 tbsp garlic chili oil\n1 tsp sesame oil",
    sauceName: "Mirin soy marinade",
    sauceDetails: "3 tbsp mirin\n2 tbsp rice vinegar\n1 tbsp low-sodium soy sauce",
    toppings: ["Steamed broccoli", "Sliced green onions", "1 tbsp sesame seeds"],
    method:
      "Cook the rice.\nStir the mirin, rice vinegar and soy sauce together.\nBrown the beef in a skillet over medium-high heat, breaking it up as it cooks.\nAdd the garlic and ginger, garlic chili oil and sesame oil, and cook for a minute.\nPour in the marinade and let it cook down until the beef is glossy.\nSteam the broccoli.\nBuild: rice, beef, broccoli, then green onions and sesame seeds.",
    minutes: null,
    serves: 2,
    tags: ["korean", "beef", "meal-prep"],
  },
  {
    slug: "southwest-slop-bowl",
    title: "Southwest Slop Bowl",
    tagline: "Beef and sweet potato in one skillet. The original slop bowl.",
    baseName: "Sweet potatoes",
    baseDetails: "2 medium sweet potatoes, diced",
    proteinName: "Southwest ground beef",
    proteinDetails:
      "1 lb lean ground beef (96/4 or 90/10)\n1 small white onion, diced\n5 cloves garlic, minced\n1 red bell pepper, diced\n1 small jalapeño, diced\n1 packet low-sodium taco seasoning",
    sauceName: "Fire-roasted tomato and green chili",
    sauceDetails: "1 can fire-roasted diced tomatoes (14.5 oz)\n1 can green chilis (4 oz, optional)\n1/4 cup beef stock",
    toppings: [
      "Shredded cheese, added per bowl",
      "Black beans (optional)",
      "Banana peppers (optional)",
      "Edamame (optional)",
    ],
    method:
      "Brown the beef with the onion and garlic in a large skillet.\nAdd the bell pepper, jalapeño and taco seasoning.\nAdd the diced sweet potatoes, fire-roasted tomatoes, green chilis and beef stock.\nCover and simmer until the sweet potatoes are tender.\nStir in any extras, like black beans or edamame.\nServe in bowls with cheese on top.",
    minutes: null,
    serves: 4,
    tags: ["tex-mex", "beef", "meal-prep", "high-fiber"],
  },
];

/** The launch bowls in the shape the pages use, as published bowls. */
export function sampleBowls(): BowlData[] {
  const date = new Date("2026-12-28T00:00:00Z");
  return SAMPLE_BOWLS.map((b, i) => ({
    ...b,
    id: `sample-${i + 1}`,
    photoUrl: null,
    status: "PUBLISHED",
    submittedBy: null,
    rejectionReason: null,
    createdAt: date,
    updatedAt: date,
  }));
}
