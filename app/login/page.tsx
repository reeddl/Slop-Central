import type { Metadata } from "next";
import { signIn } from "@/auth";
import { authConfigured } from "@/lib/admin";
import { BowlMark, Wordmark } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = { title: "Kitchen sign-in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const ready = authConfigured();

  return (
    <div className="flex justify-center px-4 py-20">
      <div className="sticker w-full max-w-md p-8 text-center">
        <div className="flex justify-center">
          <BowlMark size={72} />
        </div>
        <Wordmark className="mt-3 block text-3xl" />
        <h1 className="mt-6 font-display text-2xl font-extrabold">The kitchen</h1>
        <p className="mt-2 text-ink-soft">
          This is where bowls get added and edited. Anyone can browse the Slopopedia without signing in.
        </p>
        {error && (
          <p className="mt-5 rounded-xl border-2 border-ink bg-cream p-3 text-sm">
            {error === "AccessDenied"
              ? "That Google account isn't one of Slop Central's editors."
              : "Sign-in didn't work. Please try again."}
          </p>
        )}
        {ready ? (
          <form
            className="mt-6"
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/kitchen" });
            }}
          >
            <button type="submit" className={buttonClass("primary", "w-full")}>
              Sign in with Google
            </button>
          </form>
        ) : (
          <p className="mt-6 rounded-xl border-2 border-dashed border-ink p-3 text-sm text-ink-soft">
            Sign-in isn&rsquo;t set up on this site yet. It needs AUTH_SECRET, AUTH_GOOGLE_ID,
            AUTH_GOOGLE_SECRET and ADMIN_EMAIL in the Vercel project&rsquo;s settings.
          </p>
        )}
      </div>
    </div>
  );
}
