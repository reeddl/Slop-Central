"use client";

import { buttonClass } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-extrabold">Something spilled.</h1>
      <p className="mt-3 text-ink-soft">That page hit an error. Trying again usually fixes it.</p>
      <button type="button" onClick={reset} className={buttonClass("primary", "mt-8")}>
        Try again
      </button>
    </div>
  );
}
