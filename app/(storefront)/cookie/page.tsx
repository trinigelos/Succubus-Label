import type { Metadata } from "next";
import { CookieContent } from "./CookieContent";

export const metadata: Metadata = {
  title: "Cookie",
  description: "Informativa sui cookie di Succubus Label.",
};

export default function CookiePage() {
  return <CookieContent />;
}
