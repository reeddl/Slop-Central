import type { BowlData } from "./bowl-types";

/**
 * Starter bowls. The site shows these, read-only, whenever no database is
 * connected (local dev without Postgres, preview deploys), and
 * `npx prisma db seed` copies them into a fresh database as published bowls
 * that can then be edited or deleted from the kitchen.
 */
type SampleBowl = Omit<BowlData, "id" | "status" | "createdAt" | "updatedAt" | "photoUrl">;

export const SAMPLE_BOWLS: SampleBowl[] = [
  {
    slug: "gochujang-chicken",
    title: "Gochujang Chicken Bowl",
    tagline: "Sticky, spicy, crunchy. The weeknight one.",
    baseName: "Jasmine rice",
    baseDetails: "1 1/2 cups jasmine rice, rinsed until the water runs clear\n2 1/4 cups water\nPinch of salt",
    proteinName: "Gochujang chicken thighs",
    proteinDetails:
      "1 1/2 lb boneless skinless chicken thighs\n3 tbsp gochujang\n2 tbsp soy sauce\n1 tbsp honey\n1 tbsp rice vinegar\n2 cloves garlic, grated\n1 tsp grated ginger",
    sauceName: "Gochujang mayo",
    sauceDetails: "1/3 cup Kewpie mayo\n1 tbsp gochujang\n1 tsp lime juice\n1 tsp toasted sesame oil",
    toppings: [
      "1 English cucumber, sliced thin and quick-pickled",
      "1/2 cup kimchi",
      "3 scallions, sliced",
      "Toasted sesame seeds",
      "Crispy fried shallots",
    ],
    method:
      "Rinse and cook the rice. Keep it covered while you do everything else.\nToss the cucumber with 2 tbsp rice vinegar, 1 tsp sugar and a pinch of salt. Let it sit.\nWhisk the gochujang, soy, honey, vinegar, garlic and ginger. Coat the chicken and marinate at least 15 minutes.\nCook the chicken in a hot oiled skillet, 5 to 6 minutes a side, until charred at the edges. Brush on any leftover marinade for the last minute.\nRest the chicken 5 minutes, then slice.\nStir the sauce together.\nBuild: rice, chicken, a drizzle of sauce, then cucumbers, kimchi, scallions, sesame and shallots.",
    minutes: 35,
    serves: 4,
    tags: ["spicy", "korean-ish", "weeknight"],
  },
  {
    slug: "chipotle-steak",
    title: "Chipotle Steak Bowl",
    tagline: "Better than the line. Way more char.",
    baseName: "Cilantro lime rice and black beans",
    baseDetails:
      "1 1/2 cups long-grain rice\n1 lime, zested and juiced\nBig handful of cilantro, chopped\n1 can black beans, warmed with cumin and salt",
    proteinName: "Chipotle skirt steak",
    proteinDetails:
      "1 1/2 lb skirt steak\n2 chipotles in adobo plus 1 tbsp of the sauce\n2 tbsp olive oil\n1 tsp cumin\n1 tsp dried oregano\n3 cloves garlic\nJuice of 1 lime\n1 tsp salt",
    sauceName: "Lime crema",
    sauceDetails: "1/2 cup sour cream\nJuice of 1 lime\nPinch of salt\nSplash of water to loosen",
    toppings: [
      "1 cup charred corn",
      "Pico de gallo",
      "1 avocado, sliced",
      "Crumbled cotija",
      "Pickled jalapeños",
    ],
    method:
      "Blend the chipotles, adobo, oil, cumin, oregano, garlic, lime and salt. Marinate the steak 30 minutes, or overnight.\nCook the rice, then fold in the lime zest, juice and cilantro.\nChar the corn in a dry skillet until it pops and blackens in spots.\nSear the steak over very high heat, 3 minutes a side for medium-rare. Rest 5 minutes and slice thin against the grain.\nStir the crema together.\nBuild: rice and beans, steak, corn, pico, avocado, cotija, jalapeños, then crema over everything.",
    minutes: 45,
    serves: 4,
    tags: ["beef", "tex-mex", "meal-prep"],
  },
  {
    slug: "crispy-tofu-peanut",
    title: "Crispy Tofu Peanut Bowl",
    tagline: "Proof that tofu can be the best thing in the bowl.",
    baseName: "Rice noodles",
    baseDetails: "8 oz flat rice noodles\n1 tsp toasted sesame oil",
    proteinName: "Crispy tofu",
    proteinDetails: "1 block extra-firm tofu, pressed and cubed\n2 tbsp cornstarch\n1 tbsp soy sauce\nNeutral oil for the pan",
    sauceName: "Peanut lime sauce",
    sauceDetails:
      "1/3 cup peanut butter\n2 tbsp soy sauce\n2 tbsp lime juice\n1 tbsp maple syrup\n1 tbsp sriracha\n1 clove garlic, grated\nHot water to thin",
    toppings: [
      "1 carrot, shredded",
      "1 cup red cabbage, shredded",
      "Fresh mint and cilantro",
      "Crushed roasted peanuts",
      "Lime wedges",
    ],
    method:
      "Press the tofu for 15 minutes, then cube it.\nToss the tofu with soy, then cornstarch, until every side is dusty.\nFry in a thin layer of oil over medium-high heat, turning, until crisp on all sides, about 10 minutes.\nCook the noodles, rinse in cold water and toss with sesame oil.\nWhisk the sauce, adding hot water until it pours.\nBuild: noodles, tofu, carrot, cabbage, herbs, peanuts, then sauce and a lime wedge.",
    minutes: 40,
    serves: 3,
    tags: ["vegetarian", "vegan", "peanut"],
  },
  {
    slug: "greek-chicken-grain",
    title: "Greek Chicken Grain Bowl",
    tagline: "Bright, salty, lemony. Holds up for days.",
    baseName: "Lemon farro",
    baseDetails: "1 1/2 cups farro\nZest and juice of 1 lemon\n2 tbsp olive oil\nSalt",
    proteinName: "Oregano chicken",
    proteinDetails:
      "1 1/2 lb chicken thighs\n3 tbsp olive oil\nJuice of 1 lemon\n1 tbsp dried oregano\n3 cloves garlic, grated\n1 tsp smoked paprika\n1 tsp salt",
    sauceName: "Tzatziki",
    sauceDetails:
      "1 cup Greek yogurt\n1/2 cucumber, grated and squeezed dry\n1 clove garlic, grated\n1 tbsp dill, chopped\n1 tbsp lemon juice\nSalt",
    toppings: [
      "Cherry tomatoes and cucumber, chopped",
      "Crumbled feta",
      "Kalamata olives",
      "Quick-pickled red onion",
      "Fresh parsley",
    ],
    method:
      "Marinate the chicken in the oil, lemon, oregano, garlic, paprika and salt for at least 20 minutes.\nSimmer the farro in salted water until chewy-tender, about 25 minutes. Drain and dress with the lemon and olive oil.\nRoast the chicken at 425°F for 20 to 25 minutes, then broil 2 minutes for color. Slice.\nStir the tzatziki together.\nBuild: farro, chicken, tomato-cucumber salad, feta, olives, onions, parsley, then a big spoon of tzatziki.",
    minutes: 45,
    serves: 4,
    tags: ["chicken", "mediterranean", "meal-prep"],
  },
  {
    slug: "hot-honey-salmon",
    title: "Hot Honey Salmon Bowl",
    tagline: "Sweet heat, coconut rice, and a little crunch.",
    baseName: "Coconut rice",
    baseDetails: "1 1/2 cups jasmine rice\n1 can coconut milk plus water to make 2 1/4 cups\n1 tsp salt\n1 tsp sugar",
    proteinName: "Hot honey salmon",
    proteinDetails: "4 salmon fillets, skin on\n3 tbsp hot honey\n1 tbsp soy sauce\n1 tsp rice vinegar\nSalt and pepper",
    sauceName: "Spicy mayo",
    sauceDetails: "1/3 cup mayo\n1 1/2 tbsp sriracha\n1 tsp lime juice",
    toppings: ["1 cup shelled edamame", "1 mango, diced", "1 avocado, sliced", "Furikake", "Sliced scallions"],
    method:
      "Cook the rice in the coconut milk, water, salt and sugar.\nMix the hot honey, soy and vinegar.\nSeason the salmon and sear skin-side down in a hot oiled pan for 4 minutes. Flip, brush with glaze, and cook 2 to 3 minutes more.\nWarm the edamame.\nStir the spicy mayo together.\nBuild: rice, salmon, edamame, mango, avocado, then spicy mayo, furikake and scallions.",
    minutes: 30,
    serves: 4,
    tags: ["fish", "sweet-heat", "quick"],
  },
  {
    slug: "smash-burger",
    title: "Smash Burger Bowl",
    tagline: "Everything you want from a double, nothing holding it together.",
    baseName: "Crispy smashed potatoes",
    baseDetails: "1 1/2 lb baby potatoes\n3 tbsp olive oil\nSalt and pepper",
    proteinName: "Smashed beef patties",
    proteinDetails: "1 lb 80/20 ground beef, rolled into 8 balls\nSalt and pepper\n4 slices American cheese",
    sauceName: "Special sauce",
    sauceDetails:
      "1/2 cup mayo\n2 tbsp ketchup\n1 tbsp yellow mustard\n2 tbsp chopped dill pickles plus a splash of brine\n1/2 tsp smoked paprika",
    toppings: ["Shredded iceberg", "Dill pickle chips", "Diced white onion", "Sliced tomato", "Sesame seeds"],
    method:
      "Boil the potatoes until fork-tender. Smash each one flat on an oiled sheet pan, season, and roast at 450°F for 25 to 30 minutes until crisp.\nStir the special sauce together.\nHeat a cast-iron pan until smoking. Smash the beef balls flat with a spatula, season, and cook 2 minutes. Flip, add cheese, cook 1 minute.\nBuild: potatoes, patties, lettuce, pickles, onion, tomato, then special sauce and sesame seeds.",
    minutes: 45,
    serves: 4,
    tags: ["beef", "comfort", "diner"],
  },
];

/** The samples in the shape the pages use, as published bowls. */
export function sampleBowls(): BowlData[] {
  const date = new Date("2026-12-28T00:00:00Z");
  return SAMPLE_BOWLS.map((b, i) => ({
    ...b,
    id: `sample-${i + 1}`,
    photoUrl: null,
    status: "PUBLISHED",
    createdAt: date,
    updatedAt: date,
  }));
}
