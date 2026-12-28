import { test } from "node:test";
import assert from "node:assert/strict";
import { AI_PROMPT_LINE, formatBowlForAi } from "../format";
import { sampleBowls } from "../../sample-bowls";

test("a bowl copies as Markdown with all four parts and numbered steps", () => {
  const bowl = sampleBowls()[0];
  const text = formatBowlForAi(bowl);
  assert.ok(text.startsWith(AI_PROMPT_LINE));
  assert.match(text, /^# Gochujang Chicken Bowl$/m);
  assert.match(text, /^## Base: Jasmine rice$/m);
  assert.match(text, /^## Protein: Gochujang chicken thighs$/m);
  assert.match(text, /^## Sauce: Gochujang mayo$/m);
  assert.match(text, /^## Toppings$/m);
  assert.match(text, /^1\. Rinse and cook the rice/m);
  assert.match(text, /^Serves: 4$/m);
  assert.ok(text.endsWith("\n") && !text.endsWith("\n\n"));
});

test("empty sections are left out", () => {
  const text = formatBowlForAi({
    title: "Bare",
    tagline: "",
    baseName: "Rice",
    baseDetails: "",
    proteinName: "Egg",
    proteinDetails: "",
    sauceName: "Soy",
    sauceDetails: "",
    toppings: [],
    method: "",
    minutes: null,
    serves: null,
  });
  assert.doesNotMatch(text, /## Toppings|## Method|Serves:/);
});
