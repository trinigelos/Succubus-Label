import type { Metadata } from "next";
import { SpedizioniResiContent } from "./SpedizioniResiContent";

export const metadata: Metadata = {
  title: "Spedizioni e resi",
  description:
    "Tempi di spedizione, imballo discreto e politica di resi di Succubus Label.",
};

export default function SpedizioniResiPage() {
  return <SpedizioniResiContent />;
}
