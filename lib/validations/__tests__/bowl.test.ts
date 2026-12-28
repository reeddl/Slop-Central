import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBowlForm } from "../bowl";

function form(fields: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  return fd;
}

const minimal = { title: "Hot Honey Salmon", baseName: "Rice", proteinName: "Salmon", sauceName: "Spicy mayo" };

test("a minimal bowl parses, with a slug from the title and a draft status", () => {
  const r = parseBowlForm(form(minimal));
  assert.ok(r.success);
  assert.equal(r.data.slug, "hot-honey-salmon");
  assert.equal(r.data.status, "DRAFT");
  assert.deepEqual(r.data.toppings, []);
  assert.equal(r.data.minutes, null);
  assert.equal(r.data.photoUrl, null);
});

test("toppings split by line and tags by comma, deduplicated", () => {
  const r = parseBowlForm(
    form({ ...minimal, toppings: "- scallions\n\n• sesame", tags: "Spicy, quick, spicy", status: "PUBLISHED" })
  );
  assert.ok(r.success);
  assert.deepEqual(r.data.toppings, ["scallions", "sesame"]);
  assert.deepEqual(r.data.tags, ["spicy", "quick"]);
  assert.equal(r.data.status, "PUBLISHED");
});

test("a typed slug is cleaned", () => {
  const r = parseBowlForm(form({ ...minimal, slug: "My Bowl!!" }));
  assert.ok(r.success);
  assert.equal(r.data.slug, "my-bowl");
});

test("missing parts and bad numbers are refused", () => {
  assert.equal(parseBowlForm(form({ title: "No parts" })).success, false);
  assert.equal(parseBowlForm(form({ ...minimal, minutes: "ten" })).success, false);
  assert.equal(parseBowlForm(form({ ...minimal, serves: "2.5" })).success, false);
});
