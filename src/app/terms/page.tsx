import type { Metadata } from "next";
import PolicyRoute from "@/components/content/PolicyRoute";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Clay & Crystal website and placing order requests.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <PolicyRoute slug="terms" />;
}
