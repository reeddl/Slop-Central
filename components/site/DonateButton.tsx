import { donateConfig } from "@/lib/donate";
import { buttonClass, type ButtonVariant } from "@/components/ui/button";

/** Opens the charity's Every.org donation page in a new tab. */
export function DonateButton({ variant = "primary", className = "" }: { variant?: ButtonVariant; className?: string }) {
  const { charityName, url } = donateConfig();
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      <span aria-hidden>♥</span> Donate to {charityName}
    </a>
  );
}

/** One plain line on where the money goes, for under the button. */
export function DonateNote({ className = "" }: { className?: string }) {
  const { charityName } = donateConfig();
  return (
    <p className={`text-sm text-ink-soft ${className}`}>
      Your donation goes straight to {charityName} through Every.org, a nonprofit giving platform. Slop Central never
      handles the money and isn&rsquo;t affiliated with {charityName}.
    </p>
  );
}
