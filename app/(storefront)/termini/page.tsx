import type { Metadata } from "next";
import { TerminiContent } from "./TerminiContent";

export const metadata: Metadata = {
  title: "Termini e condizioni",
  description: "Termini e condizioni di vendita di Succubus Label.",
};

export default function TerminiPage() {
  return <TerminiContent />;
}
