import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal/legal-page";

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  // Keep out of search results until the final text is published.
  robots: { index: false },
};

export default function TermsPage() {
  return <LegalPage title="قوانین و مقررات" />;
}
