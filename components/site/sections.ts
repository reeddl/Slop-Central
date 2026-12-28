/** The site's sections. Only the Slopopedia is open so far. */
export const SECTIONS = [
  { href: "/slopopedia", label: "Slopopedia", blurb: "Every bowl, built part by part.", open: true },
  { href: "/slopagram", label: "Slopagram", blurb: "Photos of the bowls you made.", open: false },
  { href: "/slop-or-not", label: "Slop or Not", blurb: "Vote on the bowls people send in.", open: false },
] as const;
