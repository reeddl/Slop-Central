import { notFound, redirect } from "next/navigation";
import { getBowlById, hasDatabase } from "@/lib/bowls";
import { requireAdminPage } from "@/lib/authz";
import { updateBowl } from "../../actions";
import { BowlForm } from "@/components/kitchen/BowlForm";

export const dynamic = "force-dynamic";

export default async function EditBowlPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  if (!hasDatabase()) redirect("/kitchen");
  const { id } = await params;
  const bowl = await getBowlById(id);
  if (!bowl) notFound();
  return (
    <div>
      <h2 className="font-display text-2xl font-extrabold">Edit {bowl.title}</h2>
      <BowlForm action={updateBowl.bind(null, bowl.id)} bowl={bowl} submitLabel="Save changes" />
    </div>
  );
}
