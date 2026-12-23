import type { Metadata } from "next";
import PolicyRoute from "@/components/content/PolicyRoute";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information the Clay & Crystal website uses and how.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PolicyRoute slug="privacy" />;
}
