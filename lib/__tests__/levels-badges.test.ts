import { test } from "node:test";
import assert from "node:assert/strict";
import { levelForXp, levelProgress, rankForLevel, xpForLevel, MAX_LEVEL } from "../levels";
import { BADGES, earnedBadgeKeys } from "../badges";
import { buildCommentTree, collectSubtreeIds } from "../commentTree";

test("level curve starts at 1 and climbs", () => {
  assert.equal(levelForXp(0), 1);
  assert.equal(xpForLevel(2), 10);
  assert.equal(levelForXp(10), 2);
  assert.equal(levelForXp(1e9), MAX_LEVEL);
  assert.equal(levelProgress(1e9).percent, 100);
});

test("ranks have slop names, none of them a put-down", () => {
  assert.equal(rankForLevel(1), "Taste Tester");
  assert.equal(rankForLevel(11), "Bowl Builder");
  assert.equal(rankForLevel(50), "Slop Legend");
});

test("badges are earned from stats", () => {
  const none = { bowlsPublished: 0, likesReceived: 0, likesGiven: 0, commentsWritten: 0, visitDays: 0 };
  assert.deepEqual(earnedBadgeKeys(none), []);
  assert.deepEqual(earnedBadgeKeys({ ...none, bowlsPublished: 1, visitDays: 7 }), ["first-bowl", "regular"]);
  assert.equal(new Set(BADGES.map((b) => b.key)).size, BADGES.length);
});

test("comment tree nests replies and sorts by likes", () => {
  const user = { id: "u", name: "A", avatarUrl: null, xp: 0 };
  const t = (s: string) => new Date(`2026-12-28T00:0${s}:00Z`);
  const tree = buildCommentTree([
    { id: "a", parentId: null, body: "a", createdAt: t("1"), user, likeCount: 0, likedByMe: false },
    { id: "b", parentId: null, body: "b", createdAt: t("2"), user, likeCount: 2, likedByMe: false },
    { id: "c", parentId: "a", body: "c", createdAt: t("3"), user, likeCount: 0, likedByMe: false },
  ]);
  assert.deepEqual(tree.map((n) => n.id), ["b", "a"]);
  assert.equal(tree[1].replies[0].id, "c");
  assert.deepEqual(collectSubtreeIds("a", [{ id: "a", parentId: null }, { id: "c", parentId: "a" }, { id: "b", parentId: null }]).sort(), ["a", "c"]);
});
