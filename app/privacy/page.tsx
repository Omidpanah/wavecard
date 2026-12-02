import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal/legal-page";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  // Keep out of search results until the final text is published.
  robots: { index: false },
};

export default function PrivacyPage() {
  return <LegalPage title="حریم خصوصی" />;
}
