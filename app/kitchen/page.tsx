import Link from "next/link";
import { getSession, isAdmin } from "@/lib/authz";
import { hasDatabase, listBowls } from "@/lib/bowls";
import { buttonClass } from "@/components/ui/button";
import { DeleteBowlButton } from "@/components/kitchen/DeleteBowlButton";
import { ReviewButtons } from "@/components/kitchen/ReviewButtons";
import { lines } from "@/lib/bowl-types";

export const dynamic = "force-dynamic";

const STATUS_LABEL = { DRAFT: "Draft", PENDING: "Waiting", PUBLISHED: "Live", REJECTED: "Sent back" } as const;

export default async function KitchenPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [{ saved }, session, all] = await Promise.all([searchParams, getSession(), listBowls()]);
  const admin = isAdmin(session?.user.role);
  const canSave = hasDatabase();
  const queue = all.filter((b) => b.status === "PENDING");
  const rest = all.filter((b) => b.status !== "PENDING");

  return (
    <div className="space-y-12">
      {saved && <p className="rounded-xl border-2 border-ink bg-pickle-light p-3 font-medium">Saved.</p>}

      <section>
        <h2 className="font-display text-2xl font-extrabold">
          Waiting for review <span className="text-ink-soft">({queue.length})</span>
        </h2>
        {queue.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nothing waiting. The queue is clear.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {queue.map((b) => (
              <li key={b.id} className="sticker space-y-3 p-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-xl font-extrabold">{b.title}</h3>
                  {b.submittedBy && (
                    <span className="text-sm text-ink-soft">
                      from{" "}
                      <Link href={`/profile/${b.submittedBy.id}`} className="font-bold underline underline-offset-2">
                        {b.submittedBy.name}
                      </Link>
                    </span>
                  )}
                </div>
                {b.tagline && <p className="text-ink-soft">{b.tagline}</p>}
                <dl className="grid gap-2 text-sm sm:grid-cols-4">
                  {[
                    ["Base", b.baseName, lines(b.baseDetails)],
                    ["Protein", b.proteinName, lines(b.proteinDetails)],
                    ["Sauce", b.sauceName, lines(b.sauceDetails)],
                    ["Toppings", "", b.toppings],
                  ].map(([label, name, items]) => (
                    <div key={label as string} className="rounded-xl border-2 border-ink/20 p-2">
                      <dt className="font-bold">
                        {label as string}
                        {name ? `: ${name}` : ""}
                      </dt>
                      <dd className="text-ink-soft">{(items as string[]).join(", ") || "–"}</dd>
                    </div>
                  ))}
                </dl>
                {b.method && <p className="whitespace-pre-line text-sm">{b.method}</p>}
                <div className="flex flex-wrap items-center gap-3">
                  <ReviewButtons id={b.id} />
                  {admin && (
                    <Link href={`/kitchen/${b.id}/edit`} className="text-sm font-bold underline underline-offset-4">
                      Edit first
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {admin && (
        <section>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold">
              All bowls <span className="text-ink-soft">({rest.length})</span>
            </h2>
            {canSave && (
              <Link href="/kitchen/new" className={buttonClass("primary")}>
                New bowl
              </Link>
            )}
          </div>
          <ul className="mt-4 space-y-3">
            {rest.map((b) => (
              <li key={b.id} className="sticker flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-display text-lg font-extrabold">{b.title}</h3>
                    <span
                      className={`rounded-full border-2 border-ink px-2 py-0.5 text-[11px] font-bold uppercase ${
                        b.status === "PUBLISHED" ? "bg-pickle-light" : "bg-cream"
                      }`}
                    >
                      {STATUS_LABEL[b.status]}
                    </span>
                  </div>
                  <p className="truncate text-sm text-ink-soft">
                    {b.baseName} · {b.proteinName} · {b.sauceName}
                    {b.submittedBy ? ` · from ${b.submittedBy.name}` : ""}
                  </p>
                </div>
                {b.status === "PUBLISHED" && (
                  <Link href={`/slopopedia/${b.slug}`} className="text-sm font-bold underline underline-offset-4">
                    View
                  </Link>
                )}
                {canSave && (
                  <>
                    <Link href={`/kitchen/${b.id}/edit`} className={buttonClass("secondary", "px-4 py-2 text-sm")}>
                      Edit
                    </Link>
                    <DeleteBowlButton id={b.id} title={b.title} />
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
