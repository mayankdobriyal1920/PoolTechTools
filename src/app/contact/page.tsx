import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | PoolTechTools",
  description: "Contact PoolTechTools support.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-900">Contact</h1>
      <div className="mt-6 space-y-4 text-brand-800">
        <p>For support, feedback, or corrections, email us:</p>
        <a href="mailto:hello@pooltechkit.online" className="text-brand-700 underline">
          hello@pooltechkit.online
        </a>
        <p>Please include the tool name and a description of the issue. We read every message and correct mistakes promptly.</p>
      </div>
    </main>
  );
}
