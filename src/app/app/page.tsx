import type { Metadata } from "next";

import AppDownload from "@/components/AppDownload";
import Reveal from "@/components/Reveal";
import Steps from "@/components/Steps";

export const metadata: Metadata = {
  title: "Android app",
  description:
    "The Colegios app for parents and staff: your school's portal on Android, with UPI fee payments that open your UPI app, school notices as notifications and receipts saved on the phone.",
  alternates: { canonical: "/app" },
};

const steps = [
  {
    title: "Download the app",
    detail:
      "Tap Download on your Android phone. If the phone warns that the file might be harmful, tap Download anyway: the file comes from Colegios.",
  },
  {
    title: "Install it",
    detail:
      "Open the downloaded file. If asked, allow your browser to install apps, then tap Install.",
  },
  {
    title: "Enter your school ID",
    detail:
      "The first part of your school portal's address: yourschool in yourschool.colegios.in. Your school can tell you.",
  },
  {
    title: "Log in",
    detail:
      "With the same login as the school portal. Allow notifications to hear about fee approvals and school notices.",
  },
];

export default function AppPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-50/90 via-ground to-ground" />
          <div className="grid-paper absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]" />
          <div className="animate-drift absolute -top-32 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-brand-200/40 blur-[110px]" />
          <div className="absolute -bottom-40 left-[-8rem] h-[22rem] w-[22rem] rounded-full bg-saffron-100/60 blur-[110px]" />
        </div>

        <div className="shell max-w-3xl text-center">
          <Reveal>
            <span className="rail mx-auto mb-5" />
            <p className="eyebrow">For parents and staff</p>
            <h1 className="display mt-4">The Colegios app.</h1>
          </Reveal>
          <Reveal index={1}>
            <p className="lede mx-auto mt-6">
              Your school&apos;s portal on your Android phone. Fee payments open your UPI app
              directly and the payment reference is filled in for you, school notices arrive as
              notifications, and receipts save straight to the phone.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="shell grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <AppDownload />
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold">Install in four steps</h2>
            <div className="mt-6">
              <Steps steps={steps} />
            </div>
            <p className="mt-8 text-[0.9375rem] leading-relaxed text-ink-500">
              The app keeps itself up to date: when a new version is out it asks before
              updating, and you can check any time under Profile, Check for updates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
