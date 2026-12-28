import { redirect } from "next/navigation";
import { hasDatabase } from "@/lib/bowls";
import { requireAdminPage } from "@/lib/authz";
import { createBowl } from "../actions";
import { BowlForm } from "@/components/kitchen/BowlForm";

export default async function NewBowlPage() {
  await requireAdminPage();
  if (!hasDatabase()) redirect("/kitchen");
  return (
    <div>
      <h2 className="font-display text-2xl font-extrabold">New bowl</h2>
      <BowlForm action={createBowl} submitLabel="Save bowl" />
    </div>
  );
}
