import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedBowl, hasDatabase } from "@/lib/bowls";
import { lines, steps, type BowlPart } from "@/lib/bowl-types";
import { formatBowlForAi } from "@/lib/recipe-copy/format";
import { getSession, isAdmin, isStaff } from "@/lib/authz";
import { buildCommentTree, type CommentNodeData } from "@/lib/commentTree";
import { LikeButton } from "@/components/bowl/LikeButton";
import { CommentThread } from "@/components/comments/CommentThread";
import { LevelBadge } from "@/components/level/LevelBadge";
import { BowlDiagram } from "@/components/bowl/BowlDiagram";
import { CopyForAiButton } from "@/components/bowl/CopyForAiButton";
import { buttonClass } from "@/components/ui/button";
import { donateConfig } from "@/lib/donate";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

/** Likes and comments for a bowl, from the viewer's point of view. */
async function loadSocial(
  bowlId: string,
  userId: string | undefined
): Promise<{ likeCount: number; likedByMe: boolean; comments: CommentNodeData[]; total: number }> {
  const { prisma } = await import("@/lib/prisma");
  const [likeCount, myLike, rawComments, myCommentLikes] = await Promise.all([
    prisma.like.count({ where: { bowlId } }),
    userId ? prisma.like.findUnique({ where: { userId_bowlId: { userId, bowlId } } }) : null,
    prisma.comment.findMany({
      where: { bowlId },
      include: {
        user: { select: { id: true, name: true, avatarUrl: true, xp: true } },
        _count: { select: { likes: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    userId
      ? prisma.commentLike.findMany({ where: { userId, comment: { bowlId } }, select: { commentId: true } })
      : [],
  ]);
  const liked = new Set(myCommentLikes.map((l) => l.commentId));
  const comments = buildCommentTree(
    rawComments.map((c) => ({
      id: c.id,
      parentId: c.parentId,
      body: c.body,
      createdAt: c.createdAt,
      user: c.user,
      likeCount: c._count.likes,
      likedByMe: liked.has(c.id),
    }))
  );
  return { likeCount, likedByMe: Boolean(myLike), comments, total: rawComments.length };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bowl = await getPublishedBowl((await params).slug);
  if (!bowl) return { title: "Bowl not found" };
  return {
    title: bowl.title,
    description: bowl.tagline || `${bowl.baseName}, ${bowl.proteinName}, ${bowl.sauceName}.`,
    openGraph: bowl.photoUrl ? { images: [bowl.photoUrl] } : undefined,
  };
}

const PART_STYLE: Record<BowlPart, { head: string; label: string }> = {
  base: { head: "bg-part-base text-ink", label: "Base" },
  protein: { head: "bg-part-protein text-paper", label: "Protein" },
  sauce: { head: "bg-part-sauce text-ink", label: "Sauce" },
  toppings: { head: "bg-part-toppings text-paper", label: "Toppings" },
};

function PartCard({ part, name, items }: { part: BowlPart; name?: string; items: string[] }) {
  const style = PART_STYLE[part];
  return (
    <div className="sticker flex flex-col overflow-hidden">
      <div className={`border-b-[3px] border-ink px-4 py-3 ${style.head}`}>
        <p className="font-display text-xs font-extrabold uppercase tracking-widest opacity-80">{style.label}</p>
        {name && <h3 className="font-display text-lg font-extrabold leading-tight">{name}</h3>}
      </div>
      {items.length > 0 ? (
        <ul className="flex-1 space-y-1.5 p-4 text-[15px]">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex-1 p-4 text-sm text-ink-soft">Nothing more to it.</p>
      )}
    </div>
  );
}

export default async function BowlPage({ params }: Props) {
  const { slug } = await params;
  const [bowl, session] = await Promise.all([getPublishedBowl(slug), getSession()]);
  if (!bowl) notFound();

  const method = steps(bowl.method);
  const userId = session?.user.id;
  const social = hasDatabase() && !bowl.id.startsWith("sample-") ? await loadSocial(bowl.id, userId) : null;

  return (
    <article className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/slopopedia" className="font-display font-bold text-ink-soft hover:text-tomato">
        ← Slopopedia
      </Link>

      <header className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">{bowl.title}</h1>
          {bowl.tagline && <p className="mt-4 text-xl text-ink-soft">{bowl.tagline}</p>}
          <dl className="mt-6 flex flex-wrap gap-3">
            {bowl.minutes && (
              <div className="rounded-full border-2 border-ink bg-paper px-4 py-1.5 shadow-sticker-sm">
                <dt className="sr-only">Time</dt>
                <dd className="font-display font-bold">{bowl.minutes} min</dd>
              </div>
            )}
            {bowl.serves && (
              <div className="rounded-full border-2 border-ink bg-paper px-4 py-1.5 shadow-sticker-sm">
                <dt className="sr-only">Serves</dt>
                <dd className="font-display font-bold">Serves {bowl.serves}</dd>
              </div>
            )}
          </dl>
          {bowl.submittedBy && (
            <p className="mt-4 flex flex-wrap items-center gap-2 text-ink-soft">
              Recommended by
              <Link href={`/profile/${bowl.submittedBy.id}`} className="font-bold text-ink hover:text-tomato hover:underline">
                {bowl.submittedBy.name}
              </Link>
              <LevelBadge xp={bowl.submittedBy.xp} />
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {social && (
              <LikeButton bowlId={bowl.id} liked={social.likedByMe} count={social.likeCount} signedIn={Boolean(session)} />
            )}
            <CopyForAiButton text={formatBowlForAi(bowl)} />
            {isAdmin(session?.user.role) && (
              <Link href={`/kitchen/${bowl.id}/edit`} className={buttonClass("ghost")}>
                Edit
              </Link>
            )}
          </div>
        </div>
        <div className="sticker overflow-hidden bg-cream">
          {bowl.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bowl.photoUrl} alt={bowl.title} className="aspect-[4/3] w-full object-cover" />
          ) : (
            <BowlDiagram slug={bowl.slug} labels className="mx-auto aspect-square max-h-[420px] w-full p-6" />
          )}
        </div>
      </header>

      <section className="mt-14">
        <h2 className="font-display text-3xl font-extrabold">The build</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <PartCard part="base" name={bowl.baseName} items={lines(bowl.baseDetails)} />
          <PartCard part="protein" name={bowl.proteinName} items={lines(bowl.proteinDetails)} />
          <PartCard part="sauce" name={bowl.sauceName} items={lines(bowl.sauceDetails)} />
          <PartCard part="toppings" items={bowl.toppings} />
        </div>
      </section>

      {method.length > 0 && (
        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold">How to make it</h2>
          <ol className="mt-5 space-y-4">
            {method.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-mustard font-display font-extrabold shadow-sticker-sm">
                  {i + 1}
                </span>
                <p className="pt-1 text-lg">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {social && (
        <CommentThread
          bowlId={bowl.id}
          comments={social.comments}
          total={social.total}
          signedIn={Boolean(session)}
          suspended={session?.user.status === "SUSPENDED"}
          canModerate={isStaff(session?.user.role)}
        />
      )}

      <p className="mt-12 max-w-3xl text-ink-soft">
        Cooked this and loved it?{" "}
        <Link href="/donate" className="font-bold text-ink underline underline-offset-4 hover:text-tomato">
          Chip in to {donateConfig().charityName}
        </Link>{" "}
        to help feed someone else.
      </p>

      {bowl.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap gap-2">
          {bowl.tags.map((t) => (
            <span key={t} className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold">
              #{t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
