import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <p className="font-display text-8xl font-extrabold text-tomato">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold">This bowl got eaten.</h1>
      <p className="mt-3 text-ink-soft">The page you wanted isn&rsquo;t here, or never was.</p>
      <Link href="/slopopedia" className={buttonClass("primary", "mt-8")}>
        Back to the Slopopedia
      </Link>
    </div>
  );
}
