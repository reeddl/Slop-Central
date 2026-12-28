import Link from "next/link";
import { listAllBowls, hasDatabase } from "@/lib/bowls";
import { buttonClass } from "@/components/ui/button";
import { DeleteBowlButton } from "@/components/kitchen/DeleteBowlButton";

export const dynamic = "force-dynamic";

export default async function KitchenPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [{ saved }, bowls] = await Promise.all([searchParams, listAllBowls()]);
  const canSave = hasDatabase();

  return (
    <div>
      {saved && <p className="mb-6 rounded-xl border-2 border-ink bg-pickle-light p-3 font-medium">Saved.</p>}
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-extrabold">
          {bowls.length} {bowls.length === 1 ? "bowl" : "bowls"}
        </h2>
        {canSave && (
          <Link href="/kitchen/new" className={buttonClass("primary")}>
            New bowl
          </Link>
        )}
      </div>
      <ul className="mt-6 space-y-3">
        {bowls.map((b) => (
          <li key={b.id} className="sticker flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-display text-lg font-extrabold">{b.title}</h3>
                <span
                  className={`rounded-full border-2 border-ink px-2 py-0.5 text-[11px] font-bold uppercase ${
                    b.status === "PUBLISHED" ? "bg-pickle-light" : "bg-cream"
                  }`}
                >
                  {b.status === "PUBLISHED" ? "Live" : "Draft"}
                </span>
              </div>
              <p className="truncate text-sm text-ink-soft">
                {b.baseName} · {b.proteinName} · {b.sauceName}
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
    </div>
  );
}
