import type { Metadata } from "next";
import { donateConfig } from "@/lib/donate";
import { DonateButton, DonateNote } from "@/components/site/DonateButton";

export const metadata: Metadata = { title: "Donate" };

export default function DonatePage() {
  const { charityName } = donateConfig();
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <span className="inline-block -rotate-2 rounded-full border-2 border-ink bg-mustard px-3 py-1 font-display text-sm font-bold shadow-sticker-sm">
        Slop for good
      </span>
      <h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight">
        Help feed <span className="text-tomato">someone else.</span>
      </h1>
      <p className="mt-5 text-lg text-ink-soft">
        Slop Central is free, with no ads. If a bowl here fed you well, you can pay it forward with a donation to{" "}
        {charityName}, which works to end hunger.
      </p>
      <div className="mt-8 flex justify-center">
        <DonateButton className="px-7 py-3.5 text-lg" />
      </div>
      <DonateNote className="mx-auto mt-4 max-w-md" />
      <p className="mt-2 text-sm text-ink-soft">Every.org may suggest an optional tip for itself. That part is up to you.</p>
    </div>
  );
}
