import { signIn } from "@/auth";
import { authConfigured } from "@/lib/admin";
import { BowlMark } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/button";

const PERKS = [
  "Like bowls and save them to your profile",
  "Comment with your tips and swaps",
  "Recommend your own bowls for the Slopopedia",
  "Earn XP, level up and collect badges",
];

/** Shown on the profile page when nobody is signed in. Browsing never needs it. */
export function SignInCard({ error, next = "/profile" }: { error?: string; next?: string }) {
  const ready = authConfigured();
  return (
    <div className="sticker mx-auto w-full max-w-md p-8 text-center">
      <div className="flex justify-center">
        <BowlMark size={64} />
      </div>
      <h1 className="mt-4 font-display text-3xl font-extrabold">Join the slop</h1>
      <p className="mt-2 text-ink-soft">
        Everything on Slop Central is free to browse. Sign in when you want to join in:
      </p>
      <ul className="mt-4 space-y-1.5 text-left">
        {PERKS.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-tomato" aria-hidden />
            {p}
          </li>
        ))}
      </ul>
      {error && (
        <p className="mt-5 rounded-xl border-2 border-ink bg-cream p-3 text-sm">
          {error === "AccessDenied" ? "That account can't sign in right now." : "Sign-in didn't work. Please try again."}
        </p>
      )}
      {ready ? (
        <form
          className="mt-6"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: next });
          }}
        >
          <button type="submit" className={buttonClass("primary", "w-full")}>
            Continue with Google
          </button>
        </form>
      ) : (
        <p className="mt-6 rounded-xl border-2 border-dashed border-ink p-3 text-sm text-ink-soft">
          Sign-in isn&rsquo;t switched on for this site yet.
        </p>
      )}
    </div>
  );
}
