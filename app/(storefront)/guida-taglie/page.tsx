import type { Metadata } from "next";
import { GuidaTaglieContent } from "./GuidaTaglieContent";

export const metadata: Metadata = {
  title: "Guida alle taglie",
  description:
    "Come scegliere la taglia giusta per la lingerie Succubus Label.",
};

export default function GuidaTagliePage() {
  return <GuidaTaglieContent />;
}
