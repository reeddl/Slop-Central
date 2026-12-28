import type { Metadata } from "next";
import { getSession } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";
import { SignInCard } from "@/components/auth/SignInCard";
import { BowlForm } from "@/components/kitchen/BowlForm";
import { recommendBowl } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Recommend a bowl" };

export default async function RecommendPage() {
  const session = hasDatabase() ? await getSession() : null;
  if (!session) {
    return (
      <div className="px-4 py-16">
        <SignInCard next="/recommend" />
      </div>
    );
  }
  if (session.user.status !== "ACTIVE") {
    return <p className="mx-auto max-w-xl px-4 py-24 text-center">Your account can&rsquo;t recommend bowls right now.</p>;
  }
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold">Recommend a bowl</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">
        Got a bowl that slaps? Break it into its four parts. The kitchen checks every recommendation before it goes
        live, and you earn XP when it does.
      </p>
      <BowlForm action={recommendBowl} submitLabel="Send to the kitchen" mode="member" />
    </div>
  );
}
