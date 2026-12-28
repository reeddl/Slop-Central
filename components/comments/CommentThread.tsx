import Link from "next/link";
import { CommentTree } from "./CommentTree";
import { addComment } from "@/app/slopopedia/[slug]/actions";
import { COMMENT_XP_RULES } from "@/lib/xp-rules";
import type { CommentNodeData } from "@/lib/commentTree";
import { buttonClass } from "@/components/ui/button";

export function CommentThread({
  bowlId,
  comments,
  total,
  signedIn,
  suspended = false,
  canModerate = false,
}: {
  bowlId: string;
  comments: CommentNodeData[];
  total: number;
  signedIn: boolean;
  suspended?: boolean;
  canModerate?: boolean;
}) {
  const canPost = signedIn && !suspended;
  return (
    <section className="mt-14 max-w-3xl">
      <h2 className="font-display text-3xl font-extrabold">Comments {total > 0 && <span className="text-ink-soft">({total})</span>}</h2>

      {canPost ? (
        <form action={addComment.bind(null, bowlId, null)} className="mt-5 flex flex-col gap-2">
          <textarea name="body" rows={3} required placeholder="Made it? Share a tip, a swap or how it went…" className="field" />
          <p className="text-sm text-ink-soft">
            Helpful comments (4 or more words, on someone else&rsquo;s bowl) earn XP: your first on each bowl, up to{" "}
            {COMMENT_XP_RULES.maxPerDay} a day.
          </p>
          <button type="submit" className={buttonClass("primary", "self-end")}>
            Post comment
          </button>
        </form>
      ) : suspended ? (
        <p className="mt-4 text-ink-soft">Your account can read comments but can&rsquo;t post right now.</p>
      ) : (
        <p className="mt-4 rounded-xl border-2 border-dashed border-ink p-4">
          <Link href="/profile" className="font-bold underline underline-offset-4 hover:text-tomato">
            Sign in
          </Link>{" "}
          to comment. Reading is open to everyone.
        </p>
      )}

      <div className="mt-6">
        {comments.length === 0 ? (
          <p className="text-ink-soft">No comments yet. Be the first.</p>
        ) : (
          <CommentTree bowlId={bowlId} comments={comments} signedIn={canPost} canModerate={canModerate} />
        )}
      </div>
    </section>
  );
}
