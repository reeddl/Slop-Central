"use client";

import { useActionState } from "react";
import type { BowlData } from "@/lib/bowl-types";
import type { BowlFormState } from "@/lib/form-errors";
import { buttonClass } from "@/components/ui/button";
import { PhotoUpload } from "./PhotoUpload";

type Action = (prev: BowlFormState, formData: FormData) => Promise<BowlFormState>;

function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={name} className="block">
      <span className="font-display font-bold">{label}</span>
      {hint && <span className="ml-2 text-sm text-ink-soft">{hint}</span>}
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-sm font-bold text-tomato-dark">{error}</span>}
    </label>
  );
}

const PARTS = [
  { key: "base", label: "Base", color: "bg-part-base", example: "Jasmine rice" },
  { key: "protein", label: "Protein", color: "bg-part-protein text-paper", example: "Gochujang chicken thighs" },
  { key: "sauce", label: "Sauce", color: "bg-part-sauce", example: "Gochujang mayo" },
] as const;

export function BowlForm({
  action,
  bowl,
  submitLabel,
  mode = "editor",
}: {
  action: Action;
  bowl?: BowlData;
  submitLabel: string;
  /** Members can't set the status; their bowls always go to review. */
  mode?: "editor" | "member";
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const e = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="mt-6 space-y-8">
      {state.error && (
        <p role="alert" className="rounded-xl border-2 border-ink bg-tomato p-3 font-bold text-paper">
          {state.error}
        </p>
      )}

      <div className="sticker space-y-5 p-5">
        <Field label="Name" name="title" error={e.title}>
          <input id="title" name="title" required defaultValue={bowl?.title} className="field" placeholder="Hot Honey Salmon Bowl" />
        </Field>
        <Field label="Tagline" name="tagline" error={e.tagline} hint="One line that sells it">
          <input id="tagline" name="tagline" defaultValue={bowl?.tagline} className="field" />
        </Field>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="URL name" name="slug" error={e.slug} hint="Optional">
            <input id="slug" name="slug" defaultValue={bowl?.slug} className="field" placeholder="hot-honey-salmon" />
          </Field>
          <Field label="Minutes" name="minutes" error={e.minutes}>
            <input id="minutes" name="minutes" inputMode="numeric" defaultValue={bowl?.minutes ?? ""} className="field" />
          </Field>
          <Field label="Serves" name="serves" error={e.serves}>
            <input id="serves" name="serves" inputMode="numeric" defaultValue={bowl?.serves ?? ""} className="field" />
          </Field>
        </div>
        <div>
          <span className="font-display font-bold">Photo</span>
          <div className="mt-1.5">
            <PhotoUpload name="photoUrl" defaultValue={bowl?.photoUrl} />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {PARTS.map((p) => {
          const nameKey = `${p.key}Name` as const;
          const detailsKey = `${p.key}Details` as const;
          return (
            <div key={p.key} className="sticker overflow-hidden">
              <div className={`border-b-[3px] border-ink px-5 py-2 font-display font-extrabold uppercase tracking-wide ${p.color}`}>
                {p.label}
              </div>
              <div className="space-y-4 p-5">
                <Field label="Name" name={nameKey} error={e[nameKey]}>
                  <input id={nameKey} name={nameKey} required defaultValue={bowl?.[nameKey]} className="field" placeholder={p.example} />
                </Field>
                <Field label="Ingredients and notes" name={detailsKey} error={e[detailsKey]} hint="One per line">
                  <textarea id={detailsKey} name={detailsKey} rows={5} defaultValue={bowl?.[detailsKey]} className="field font-mono text-sm" />
                </Field>
              </div>
            </div>
          );
        })}
        <div className="sticker overflow-hidden">
          <div className="border-b-[3px] border-ink bg-part-toppings px-5 py-2 font-display font-extrabold uppercase tracking-wide text-paper">
            Toppings
          </div>
          <div className="p-5">
            <Field label="Toppings" name="toppings" error={e.toppings} hint="One per line, amounts included">
              <textarea
                id="toppings"
                name="toppings"
                rows={8}
                defaultValue={bowl?.toppings.join("\n")}
                className="field font-mono text-sm"
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="sticker space-y-5 p-5">
        <Field label="Method" name="method" error={e.method} hint="One step per line">
          <textarea id="method" name="method" rows={8} defaultValue={bowl?.method} className="field" />
        </Field>
        <Field label="Tags" name="tags" error={e.tags} hint="Comma-separated, like spicy, quick">
          <input id="tags" name="tags" defaultValue={bowl?.tags.join(", ")} className="field" />
        </Field>
{mode === "editor" && (
        <fieldset>
          <legend className="font-display font-bold">Status</legend>
          <div className="mt-2 flex flex-wrap gap-4">
            {(bowl?.status === "PENDING" || bowl?.status === "REJECTED") && (
              <label className="flex items-center gap-2">
                <input type="radio" name="status" value={bowl.status} defaultChecked className="size-4 accent-ink" />
                {bowl.status === "PENDING" ? "Waiting for review" : "Sent back"}
              </label>
            )}
            <label className="flex items-center gap-2">
              <input type="radio" name="status" value="DRAFT" defaultChecked={(bowl?.status ?? "DRAFT") === "DRAFT"} className="size-4 accent-ink" />
              Draft (only staff see it)
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="status" value="PUBLISHED" defaultChecked={bowl?.status === "PUBLISHED"} className="size-4 accent-ink" />
              Live in the Slopopedia
            </label>
          </div>
        </fieldset>
        )}
      </div>

      <button type="submit" disabled={pending} className={buttonClass("primary", "px-8 py-3.5 text-lg")}>
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
