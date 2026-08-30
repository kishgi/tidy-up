import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Tidy Up",
  description: "Privacy Policy for Tidy Up cleaning services.",
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="container max-w-2xl">
        <Link href="/" className="label-sm mb-8 inline-block hover:underline">
          ← Back to home
        </Link>
        <h1 className="heading-xl mb-6">Privacy Policy</h1>
        <div className="body-md flex flex-col gap-4">
          <p>
            This Privacy Policy will be updated with Tidy Up's full privacy
            practices before the service goes live. If you have any questions,
            please contact us via WhatsApp.
          </p>
          <p style={{ color: "rgba(32,37,34,0.5)", fontSize: "0.875rem" }}>
            Last updated: {new Date().toLocaleDateString("en-LK", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>
    </main>
  );
}
