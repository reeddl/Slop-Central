import { test } from "node:test";
import assert from "node:assert/strict";
import { lines, slugify, steps } from "../bowl-types";

test("slugify makes clean URL names", () => {
  assert.equal(slugify("Hot Honey Salmon!"), "hot-honey-salmon");
  assert.equal(slugify("  Mac & Cheese  "), "mac-and-cheese");
  assert.equal(slugify("Crème Fraîche Bowl"), "creme-fraiche-bowl");
  assert.equal(slugify("!!!"), "bowl");
});

test("lines drops bullets and blank lines", () => {
  assert.deepEqual(lines("- rice\n\n• 2 tbsp soy\n  * scallions  "), ["rice", "2 tbsp soy", "scallions"]);
});

test("steps drops typed numbering", () => {
  assert.deepEqual(steps("1. Cook rice\nStep 2: Sear chicken\n3) Build bowl\nTaste"), [
    "Cook rice",
    "Sear chicken",
    "Build bowl",
    "Taste",
  ]);
});
