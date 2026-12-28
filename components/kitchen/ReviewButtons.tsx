"use client";

import { useState, useTransition } from "react";
import { approveBowl, rejectBowl } from "@/app/kitchen/actions";
import { buttonClass } from "@/components/ui/button";

export function ReviewButtons({ id }: { id: string }) {
  const [rejecting, setRejecting] = useState(false);
  const [pending, start] = useTransition();
  if (rejecting) {
    return (
      <form action={rejectBowl.bind(null, id)} className="flex w-full flex-wrap gap-2">
        <input name="reason" placeholder="Note for the person who sent it (optional)" className="field min-w-0 flex-1 py-2 text-sm" />
        <button type="submit" className={buttonClass("danger", "px-4 py-2 text-sm")}>
          Send back
        </button>
        <button type="button" onClick={() => setRejecting(false)} className={buttonClass("ghost", "px-3 py-2 text-sm")}>
          Cancel
        </button>
      </form>
    );
  }
  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => start(() => approveBowl(id))}
        className={buttonClass("primary", "px-4 py-2 text-sm")}
      >
        {pending ? "Publishing…" : "Publish"}
      </button>
      <button type="button" onClick={() => setRejecting(true)} className={buttonClass("secondary", "px-4 py-2 text-sm")}>
        Send back
      </button>
    </div>
  );
}
