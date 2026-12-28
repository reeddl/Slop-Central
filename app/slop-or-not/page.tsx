import type { Metadata } from "next";
import { ComingSoon } from "@/components/site/ComingSoon";

export const metadata: Metadata = { title: "Slop or Not" };

export default function SlopOrNotPage() {
  return (
    <ComingSoon
      title="Slop or "
      accent="Not"
      blurb="People send in their bowls, everyone votes. Good slop rises, bad slop goes back in the pan."
    />
  );
}
