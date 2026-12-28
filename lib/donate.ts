/**
 * The charity the Donate button sends people to. Donations go straight to the
 * charity through Every.org, a nonprofit giving platform; the site never
 * touches the money.
 *
 * To switch charities, set DONATE_CHARITY_NAME and DONATE_EVERYORG_SLUG in
 * Vercel (or change the defaults here). The slug is the last part of the
 * charity's Every.org page, e.g. every.org/feedingamerica, or its EIN.
 */
export interface DonateConfig {
  charityName: string;
  url: string;
}

export function donateConfig(): DonateConfig {
  const charityName = process.env.DONATE_CHARITY_NAME?.trim() || "Feeding America";
  const slug = (process.env.DONATE_EVERYORG_SLUG?.trim() || "feedingamerica").replace(/[^a-z0-9-]/gi, "");
  return { charityName, url: `https://www.every.org/${slug}#donate` };
}
