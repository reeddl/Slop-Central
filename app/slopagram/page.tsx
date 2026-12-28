import type { Metadata } from "next";
import { ComingSoon } from "@/components/site/ComingSoon";

export const metadata: Metadata = { title: "Slopagram" };

export default function SlopagramPage() {
  return (
    <ComingSoon
      title="Slopa"
      accent="gram"
      blurb="A feed of photos of the bowls you made from the Slopopedia. It opens once people are cooking."
    />
  );
}
