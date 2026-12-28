import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function ThanksPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <span className="text-6xl" aria-hidden>
        🥣
      </span>
      <h1 className="mt-4 font-display text-4xl font-extrabold">Bowl received.</h1>
      <p className="mt-3 text-lg text-ink-soft">
        The kitchen reviews every recommendation before it goes into the Slopopedia. You&rsquo;ll see its status on
        your profile, and you earn 30 XP when it goes live.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/profile" className={buttonClass("primary")}>
          Go to your profile
        </Link>
        <Link href="/" className={buttonClass("secondary")}>
          Back to the bowls
        </Link>
      </div>
    </div>
  );
}
