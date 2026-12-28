/**
 * Turns a bowl into clean Markdown with a short prompt on top, ready to paste
 * into Claude, ChatGPT or any other chat assistant.
 */
import { lines, steps, type BowlData } from "../bowl-types";

export const AI_PROMPT_LINE =
  "Here's a bowl recipe from Slop Central. I'd like your help with it, for example scaling it, suggesting swaps, or estimating calories and macros per serving.";

export type CopyableBowl = Pick<
  BowlData,
  | "title"
  | "tagline"
  | "baseName"
  | "baseDetails"
  | "proteinName"
  | "proteinDetails"
  | "sauceName"
  | "sauceDetails"
  | "toppings"
  | "method"
  | "minutes"
  | "serves"
>;

function section(heading: string, name: string, details: string): string[] {
  const items = lines(details);
  return [`## ${heading}: ${name.trim()}`, ...items.map((l) => `- ${l}`), ""];
}

export function formatBowlForAi(bowl: CopyableBowl): string {
  const parts: string[] = [AI_PROMPT_LINE, "", `# ${bowl.title.trim()}`, ""];
  if (bowl.tagline.trim()) parts.push(bowl.tagline.trim(), "");

  const facts: string[] = [];
  if (bowl.serves) facts.push(`Serves: ${bowl.serves}`);
  if (bowl.minutes) facts.push(`Time: ${bowl.minutes} minutes`);
  if (facts.length) parts.push(...facts, "");

  parts.push(...section("Base", bowl.baseName, bowl.baseDetails));
  parts.push(...section("Protein", bowl.proteinName, bowl.proteinDetails));
  parts.push(...section("Sauce", bowl.sauceName, bowl.sauceDetails));
  const toppings = bowl.toppings.map((t) => t.trim()).filter(Boolean);
  if (toppings.length) parts.push("## Toppings", ...toppings.map((t) => `- ${t}`), "");

  const method = steps(bowl.method);
  if (method.length) parts.push("## Method", ...method.map((s, i) => `${i + 1}. ${s}`), "");

  return parts.join("\n").trimEnd() + "\n";
}
