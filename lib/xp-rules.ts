import type { XpKind } from "@prisma/client";

/** XP per action. Change a number here and new awards use it; history is untouched. */
export const XP_POINTS = {
  DAILY_VISIT: 5,
  COMMENT: 3,
  LIKE_GIVEN: 1,
  LIKE_RECEIVED: 3,
  BOWL_PUBLISHED: 30,
} as const satisfies Record<XpKind, number>;

/** Plain-words list for the profile page, in the order people meet them. */
export const XP_EXPLAINED: { kind: XpKind; label: string }[] = [
  { kind: "DAILY_VISIT", label: "Visiting while signed in (once a day)" },
  { kind: "LIKE_GIVEN", label: "Liking someone else's bowl" },
  { kind: "COMMENT", label: "A helpful comment on someone else's bowl" },
  { kind: "LIKE_RECEIVED", label: "Someone liking a bowl you recommended" },
  { kind: "BOWL_PUBLISHED", label: "A bowl you recommended going into the Slopopedia" },
];

/**
 * Comment anti-spam. Comments always post; they only earn XP when they are
 * substantive, on someone else's bowl, your first XP comment on that bowl,
 * and within the rolling 24-hour cap.
 */
export const COMMENT_XP_RULES = {
  minLength: 20,
  minWords: 4,
  maxPerDay: 3,
} as const;
