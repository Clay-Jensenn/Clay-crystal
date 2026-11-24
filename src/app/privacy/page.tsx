import type { Metadata } from "next";
import PolicyPage from "@/components/ui/PolicyPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information the Clay & Crystal website uses and how.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      path="/privacy"
      title="Privacy Policy"
      updated="November 2026"
      intro="We keep things simple: this website doesn't have accounts and doesn't take payments."
      sections={[
        {
          id: "device",
          title: "What stays on your device",
          body: (
            <>
              <p>Your shopping bag and saved pieces are stored in your own browser (local storage) so they&rsquo;re still there when you come back.</p>
              <p>This information isn&rsquo;t sent to us. You can remove it at any time by clearing your bag and saved pieces, or your browser data.</p>
            </>
          ),
        },
        {
          id: "orders",
          title: "Order requests & messages",
          body: (
            <>
              <p>
                When you fill in the checkout or contact form, the website prepares a message on your device. Nothing is sent to us until you choose to
                send that message on Instagram.
              </p>
              <p>We use the details you send (name, phone, address and notes) only to confirm, make and deliver your order, or to reply to you.</p>
            </>
          ),
        },
        {
          id: "newsletter",
          title: "Newsletter",
          body: <p>If you subscribe to our newsletter, we&rsquo;ll use your email only to send Clay &amp; Crystal news. You can unsubscribe at any time.</p>,
        },
        {
          id: "instagram",
          title: "Instagram",
          body: (
            <p>
              Links to Instagram take you to a service run by Meta, which has its own privacy policy. Messages you send us there are handled under
              Instagram&rsquo;s terms.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Questions",
          body: (
            <p>
              For any privacy question, message us on <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer">Instagram</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
