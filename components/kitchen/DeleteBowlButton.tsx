"use client";

import { useTransition } from "react";
import { deleteBowl } from "@/app/kitchen/actions";
import { buttonClass } from "@/components/ui/button";

export function DeleteBowlButton({ id, title }: { id: string; title: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      className={buttonClass("danger", "px-4 py-2 text-sm")}
      onClick={() => {
        if (window.confirm(`Delete "${title}" for good? This can't be undone.`)) start(() => deleteBowl(id));
      }}
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
