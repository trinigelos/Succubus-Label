import type { Metadata } from "next";
import { PrivacyContent } from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Informativa sulla privacy di Succubus Label.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
