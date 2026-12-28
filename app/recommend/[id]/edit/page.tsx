import { notFound } from "next/navigation";
import { requireMemberPage } from "@/lib/authz";
import { getBowlById, hasDatabase } from "@/lib/bowls";
import { BowlForm } from "@/components/kitchen/BowlForm";
import { updateRecommendation } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditRecommendationPage({ params }: { params: Promise<{ id: string }> }) {
  if (!hasDatabase()) notFound();
  const session = await requireMemberPage();
  const bowl = await getBowlById((await params).id);
  if (!bowl || bowl.submittedBy?.id !== session.user.id || (bowl.status !== "PENDING" && bowl.status !== "REJECTED")) {
    notFound();
  }
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold">Edit {bowl.title}</h1>
      {bowl.rejectionReason && (
        <p className="mt-4 rounded-xl border-2 border-ink bg-cream p-3">Note from the kitchen: {bowl.rejectionReason}</p>
      )}
      <BowlForm action={updateRecommendation.bind(null, bowl.id)} bowl={bowl} submitLabel="Send it back to the kitchen" mode="member" />
    </div>
  );
}
