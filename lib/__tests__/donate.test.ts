import { test } from "node:test";
import assert from "node:assert/strict";
import { donateConfig } from "../donate";

test("defaults to Feeding America's Every.org donate page", () => {
  delete process.env.DONATE_CHARITY_NAME;
  delete process.env.DONATE_EVERYORG_SLUG;
  assert.deepEqual(donateConfig(), {
    charityName: "Feeding America",
    url: "https://www.every.org/feedingamerica#donate",
  });
});

test("the charity can be changed, and a bad slug can't inject a URL", () => {
  process.env.DONATE_CHARITY_NAME = "Another Food Bank";
  process.env.DONATE_EVERYORG_SLUG = "another-food-bank/../x?y";
  assert.deepEqual(donateConfig(), {
    charityName: "Another Food Bank",
    url: "https://www.every.org/another-food-bankxy#donate",
  });
  delete process.env.DONATE_CHARITY_NAME;
  delete process.env.DONATE_EVERYORG_SLUG;
});
