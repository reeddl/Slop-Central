import { redirect } from "next/navigation";
import { hasDatabase } from "@/lib/bowls";
import { createBowl } from "../actions";
import { BowlForm } from "@/components/kitchen/BowlForm";

export default function NewBowlPage() {
  if (!hasDatabase()) redirect("/kitchen");
  return (
    <div>
      <h2 className="font-display text-2xl font-extrabold">New bowl</h2>
      <BowlForm action={createBowl} submitLabel="Save bowl" />
    </div>
  );
}
