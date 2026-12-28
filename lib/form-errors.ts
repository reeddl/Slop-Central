import type { ZodError } from "zod";

export interface BowlFormState {
  error?: string;
  fieldErrors?: Record<string, string>;
}

/** The first message for each field, for showing under the inputs. */
export function fieldErrorsFrom(error: ZodError): BowlFormState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] ??= issue.message;
  }
  return { error: "Some fields need fixing.", fieldErrors };
}
