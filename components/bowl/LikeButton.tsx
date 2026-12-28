import Link from "next/link";
import { toggleLike } from "@/app/slopopedia/[slug]/actions";
import { buttonClass } from "@/components/ui/button";

/** Signed-in members toggle a like; everyone else gets a nudge to sign in. */
export function LikeButton({
  bowlId,
  liked,
  count,
  signedIn,
}: {
  bowlId: string;
  liked: boolean;
  count: number;
  signedIn: boolean;
}) {
  const label = `${liked ? "♥ Liked" : "♡ Like"} · ${count}`;
  if (!signedIn) {
    return (
      <Link href="/profile" className={buttonClass("secondary")} title="Sign in to like bowls">
        {label}
      </Link>
    );
  }
  return (
    <form action={toggleLike.bind(null, bowlId)}>
      <button type="submit" aria-pressed={liked} className={buttonClass(liked ? "primary" : "secondary")}>
        {label}
      </button>
    </form>
  );
}
