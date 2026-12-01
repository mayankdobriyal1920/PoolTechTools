import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | PoolTechTools",
  description: "About PoolTechTools pool volume, chemical, and service report toolkit.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-900">About PoolTechTools</h1>
      <div className="mt-6 space-y-4 text-brand-800">
        <p>
          PoolTechTools is a fast, mobile-first, offline-capable toolkit for pool owners and
          independent service technicians. It includes pool volume calculations, label-rate
          chemical scaling, chlorine tracking, maintenance schedules, water test logs, and
          service reports.
        </p>
        <p>
          Calculations run in your browser. Your data stays on your device in IndexedDB, and
          you can export a full JSON or ZIP backup at any time. No account is required for the
          free features.
        </p>
        <p>
          The chemical calculator scales a dosage you enter from a product label; it is not a
          dosing recommendation. Always verify against the physical label and consult a pool
          professional.
        </p>
        <p>
          Pro is a one-time $29 license that unlocks customer and pool profiles, history,
          templates, branding, and ad-free use. Free features remain free forever.
        </p>
        <p>
          Contact:{" "}
          <a href="mailto:hello@pooltechkit.online" className="text-brand-700 underline">
            hello@pooltechkit.online
          </a>
        </p>
      </div>
    </main>
  );
}
