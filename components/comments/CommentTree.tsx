"use client";

import Link from "next/link";
import { useState } from "react";
import { LevelBadge } from "@/components/level/LevelBadge";
import { addComment, deleteComment, toggleCommentLike } from "@/app/slopopedia/[slug]/actions";
import { countDescendants, type CommentNodeData } from "@/lib/commentTree";

/** Replies stop indenting after this depth so deep threads don't squeeze to nothing. */
const MAX_INDENT_DEPTH = 4;

const smallButton = "rounded-full px-2.5 py-1 text-sm font-bold hover:bg-cream disabled:opacity-50";

interface TreeProps {
  bowlId: string;
  signedIn: boolean;
  canModerate: boolean;
}

export function CommentTree({ comments, ...rest }: TreeProps & { comments: CommentNodeData[] }) {
  return (
    <ul className="space-y-5">
      {comments.map((comment) => (
        <CommentNode key={comment.id} node={comment} depth={0} {...rest} />
      ))}
    </ul>
  );
}

function CommentNode({ node, depth, bowlId, signedIn, canModerate }: TreeProps & { node: CommentNodeData; depth: number }) {
  const [expanded, setExpanded] = useState(false);
  const [replying, setReplying] = useState(false);

  // Collapsed, each level shows only its most-liked reply (replies arrive sorted).
  const visible = expanded ? node.replies : node.replies.slice(0, 1);
  const hiddenCount = node.replies.slice(visible.length).reduce((sum, r) => sum + 1 + countDescendants(r), 0);

  return (
    <li className={depth === 0 ? "border-t-2 border-ink/15 pt-5" : ""}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {node.user.avatarUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={node.user.avatarUrl} alt="" className="size-7 rounded-full border-2 border-ink object-cover" />
        )}
        <Link href={`/profile/${node.user.id}`} className="font-bold hover:text-tomato hover:underline">
          {node.user.name}
        </Link>
        <LevelBadge xp={node.user.xp} />
        <span className="text-sm text-ink-soft">{new Date(node.createdAt).toLocaleDateString()}</span>
      </div>
      <p className="mt-1.5 whitespace-pre-line break-words">{node.body}</p>

      <div className="mt-1 flex flex-wrap items-center gap-1">
        {signedIn ? (
          <form action={toggleCommentLike.bind(null, node.id)}>
            <button
              type="submit"
              className={smallButton}
              aria-pressed={node.likedByMe}
              aria-label={node.likedByMe ? "Unlike comment" : "Like comment"}
            >
              {node.likedByMe ? "♥" : "♡"} {node.likeCount}
            </button>
          </form>
        ) : (
          <span className="px-2.5 text-sm text-ink-soft">♡ {node.likeCount}</span>
        )}
        {signedIn && (
          <button type="button" className={smallButton} onClick={() => setReplying((v) => !v)}>
            {replying ? "Cancel" : "Reply"}
          </button>
        )}
        {canModerate && (
          <form
            action={deleteComment.bind(null, node.id)}
            onSubmit={(e) => {
              const msg = node.replies.length
                ? "Delete this comment and its replies?"
                : "Delete this comment?";
              if (!window.confirm(msg)) e.preventDefault();
            }}
          >
            <button type="submit" className={`${smallButton} text-tomato-dark`}>
              Delete
            </button>
          </form>
        )}
      </div>

      {replying && (
        <form
          action={async (formData) => {
            await addComment(bowlId, node.id, formData);
            setReplying(false);
            setExpanded(true);
          }}
          className="mt-2 flex flex-col gap-2"
        >
          <textarea name="body" placeholder={`Reply to ${node.user.name}…`} rows={2} required autoFocus className="field" />
          <button type="submit" className="self-end rounded-full border-2 border-ink bg-tomato px-4 py-1.5 font-bold text-paper">
            Post reply
          </button>
        </form>
      )}

      {node.replies.length > 0 && (
        <div className={depth < MAX_INDENT_DEPTH ? "mt-3 ml-1 border-l-2 border-ink/20 pl-3 sm:ml-3 sm:pl-4" : "mt-3"}>
          <ul className="space-y-4">
            {visible.map((reply) => (
              <CommentNode
                key={reply.id}
                node={reply}
                depth={depth + 1}
                bowlId={bowlId}
                signedIn={signedIn}
                canModerate={canModerate}
              />
            ))}
          </ul>
          {hiddenCount > 0 && (
            <button type="button" className={`${smallButton} mt-2`} onClick={() => setExpanded(true)}>
              See {hiddenCount} more {hiddenCount === 1 ? "reply" : "replies"}
            </button>
          )}
          {expanded && node.replies.length > 1 && (
            <button type="button" className={`${smallButton} mt-2`} onClick={() => setExpanded(false)}>
              Show fewer
            </button>
          )}
        </div>
      )}
    </li>
  );
}
