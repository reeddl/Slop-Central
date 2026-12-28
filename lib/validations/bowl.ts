import { z } from "zod";
import { slugify } from "../bowl-types";

const listFromText = (separator: RegExp) =>
  z
    .string()
    .trim()
    .transform((val) =>
      val
        .split(separator)
        .map((t) => t.replace(/^\s*(?:[-*•·]\s+)/, "").trim())
        .filter(Boolean)
    );

const optionalWholeNumber = z
  .string()
  .trim()
  .transform((val, ctx) => {
    if (val === "") return null;
    const n = Number(val);
    if (!Number.isInteger(n) || n < 1 || n > 1000) {
      ctx.addIssue({ code: "custom", message: "Use a whole number" });
      return z.NEVER;
    }
    return n;
  });

export const bowlInputSchema = z
  .object({
    title: z.string().trim().min(1, "Give the bowl a name").max(120),
    slug: z.string().trim().max(80),
    tagline: z.string().trim().max(160),
    baseName: z.string().trim().min(1, "Name the base").max(80),
    baseDetails: z.string().trim().max(4000),
    proteinName: z.string().trim().min(1, "Name the protein").max(80),
    proteinDetails: z.string().trim().max(4000),
    sauceName: z.string().trim().min(1, "Name the sauce").max(80),
    sauceDetails: z.string().trim().max(4000),
    toppings: listFromText(/\r?\n/),
    method: z.string().trim().max(8000),
    minutes: optionalWholeNumber,
    serves: optionalWholeNumber,
    photoUrl: z.string().trim().url().optional().or(z.literal("")),
    tags: listFromText(/,/).transform((tags) => [...new Set(tags.map((t) => t.toLowerCase()))]),
    status: z.enum(["DRAFT", "PENDING", "PUBLISHED", "REJECTED"]),
  })
  .transform((data) => ({
    ...data,
    // A blank URL name is made from the title.
    slug: slugify(data.slug || data.title),
    photoUrl: data.photoUrl || null,
  }));

export type BowlInput = z.infer<typeof bowlInputSchema>;

const FIELDS = [
  "title",
  "slug",
  "tagline",
  "baseName",
  "baseDetails",
  "proteinName",
  "proteinDetails",
  "sauceName",
  "sauceDetails",
  "toppings",
  "method",
  "minutes",
  "serves",
  "photoUrl",
  "tags",
  "status",
] as const;

/** Reads the bowl form, treating a missing field as blank. */
export function parseBowlForm(formData: FormData) {
  const raw: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = formData.get(field);
    raw[field] = typeof value === "string" ? value : "";
  }
  if (!raw.status) raw.status = "DRAFT";
  return bowlInputSchema.safeParse(raw);
}
