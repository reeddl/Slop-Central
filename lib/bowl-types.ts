export type BowlStatusName = "DRAFT" | "PENDING" | "PUBLISHED" | "REJECTED";

export interface BowlAuthor {
  id: string;
  name: string;
  avatarUrl: string | null;
  xp: number;
}

/** A bowl as the pages use it, whether it came from the database or the samples. */
export interface BowlData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  baseName: string;
  baseDetails: string;
  proteinName: string;
  proteinDetails: string;
  sauceName: string;
  sauceDetails: string;
  toppings: string[];
  method: string;
  minutes: number | null;
  serves: number | null;
  photoUrl: string | null;
  tags: string[];
  status: BowlStatusName;
  rejectionReason: string | null;
  /** Who recommended it, when a member did. */
  submittedBy: BowlAuthor | null;
  createdAt: Date;
  updatedAt: Date;
}

/** The four parts every bowl is built from, in the order they go in the bowl. */
export const BOWL_PARTS = ["base", "protein", "sauce", "toppings"] as const;
export type BowlPart = (typeof BOWL_PARTS)[number];

export const PART_LABELS: Record<BowlPart, string> = {
  base: "Base",
  protein: "Protein",
  sauce: "Sauce",
  toppings: "Toppings",
};

// Bullets people type or paste in ("-", "*", "•", "·") so we don't double them up.
const LEADING_BULLET = /^\s*(?:[-*•·]\s+)/;

/** Splits a details block into clean lines, one ingredient or note each. */
export function lines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(LEADING_BULLET, "").trim())
    .filter(Boolean);
}

/** Method steps, with any "1." or "Step 1:" numbering the editor typed removed. */
export function steps(method: string): string[] {
  return lines(method).map((line) => line.replace(/^(?:step\s*)?\d+[.):]\s*/i, "").trim()).filter(Boolean);
}

/** Turns a title into a URL name: "Hot Honey Salmon!" -> "hot-honey-salmon". */
export function slugify(title: string): string {
  return (
    title
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "bowl"
  );
}
