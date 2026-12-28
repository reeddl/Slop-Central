/** Class names for Slop Central's chunky buttons, for <button> and <Link> alike. */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-ink px-5 py-2.5 font-display text-base font-bold leading-none transition-[transform,box-shadow] duration-100 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-tomato text-paper shadow-sticker hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-sticker-sm",
  secondary: "bg-paper text-ink shadow-sticker hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-sticker-sm",
  ghost: "border-transparent bg-transparent text-ink hover:bg-cream",
  danger: "bg-paper text-tomato-dark shadow-sticker-sm hover:bg-tomato hover:text-paper",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = ""): string {
  return `${BASE} ${VARIANTS[variant]} ${extra}`.trim();
}
