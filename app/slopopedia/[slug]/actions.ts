"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireMember, requireStaff } from "@/lib/authz";
import { awardComment, awardLike, revokeCommentXp } from "@/lib/xp";
import { collectSubtreeIds } from "@/lib/commentTree";

const MAX_COMMENT_LENGTH = 2000;

async function publishedBowl(bowlId: string) {
  return prisma.bowl.findFirst({
    where: { id: bowlId, status: "PUBLISHED" },
    select: { id: true, slug: true, submittedById: true },
  });
}

/** `parentId` is set when replying to another comment. */
export async function addComment(bowlId: string, parentId: string | null, formData: FormData) {
  const session = await requireMember();
  const raw = formData.get("body");
  const body = typeof raw === "string" ? raw.trim().slice(0, MAX_COMMENT_LENGTH) : "";
  if (!body) return;

  const bowl = await publishedBowl(bowlId);
  if (!bowl) return;
  if (parentId) {
    // A reply must hang off a comment on this same bowl.
    const parent = await prisma.comment.findFirst({ where: { id: parentId, bowlId }, select: { id: true } });
    if (!parent) return;
  }

  const comment = await prisma.comment.create({
    data: { bowlId, parentId, userId: session.user.id, body },
  });
  // Posting always works; only substantive, non-spammy comments earn XP.
  await awardComment({ userId: session.user.id, commentId: comment.id, body, bowl });
  revalidatePath(`/slopopedia/${bowl.slug}`);
}

export async function toggleLike(bowlId: string) {
  const session = await requireMember();
  const userId = session.user.id;
  const bowl = await publishedBowl(bowlId);
  if (!bowl) return;

  const key = { userId_bowlId: { userId, bowlId } };
  const existing = await prisma.like.findUnique({ where: key });
  if (existing) {
    // Un-liking keeps XP already paid out; re-liking can't earn it twice.
    await prisma.like.delete({ where: key });
  } else {
    await prisma.like.create({ data: { userId, bowlId } });
    await awardLike({ likerId: userId, bowl });
  }
  revalidatePath(`/slopopedia/${bowl.slug}`);
  revalidatePath("/profile");
}

export async function toggleCommentLike(commentId: string) {
  const session = await requireMember();
  const userId = session.user.id;
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { bowl: { select: { slug: true } } },
  });
  if (!comment) return;

  const key = { userId_commentId: { userId, commentId } };
  const existing = await prisma.commentLike.findUnique({ where: key });
  if (existing) await prisma.commentLike.delete({ where: key });
  else await prisma.commentLike.create({ data: { userId, commentId } });
  revalidatePath(`/slopopedia/${comment.bowl.slug}`);
}

/** Staff remove a comment and its replies, taking back any XP they earned. */
export async function deleteComment(commentId: string) {
  await requireStaff();
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { bowlId: true, bowl: { select: { slug: true } } },
  });
  if (!comment) return;
  const rows = await prisma.comment.findMany({ where: { bowlId: comment.bowlId }, select: { id: true, parentId: true } });
  const ids = collectSubtreeIds(commentId, rows);
  for (const id of ids) await revokeCommentXp(id);
  await prisma.comment.delete({ where: { id: commentId } });
  revalidatePath(`/slopopedia/${comment.bowl.slug}`);
}
