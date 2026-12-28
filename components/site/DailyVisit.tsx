import { getSession } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";

/**
 * Pays a signed-in member their once-a-day visit XP. Renders nothing; a
 * failure here never breaks the page.
 */
export async function DailyVisit() {
  if (!hasDatabase()) return null;
  const session = await getSession();
  if (!session || session.user.status !== "ACTIVE") return null;
  try {
    const { awardDailyVisit } = await import("@/lib/xp");
    await awardDailyVisit(session.user.id);
  } catch (error) {
    console.error("Daily visit XP failed:", error);
  }
  return null;
}
