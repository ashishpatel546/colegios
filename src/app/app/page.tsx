import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PlayStoreCard from "@/components/PlayStoreCard";
import Reveal from "@/components/Reveal";
import Steps from "@/components/Steps";
import { demoApp, playStoreUrl, playTrademark, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Colegios Demo on Google Play",
  description:
    "Get Colegios Demo, the Colegios school app for Android, free on Google Play. Try fees with UPI, attendance, results and school notices on a demo school, as parents and staff see them.",
  alternates: { canonical: "/app" },
};

const steps = [
  {
    title: "Install it from Google Play",
    detail:
      "Tap Get it on Google Play, then Install. It is free, and Google Play keeps it up to date.",
  },
  {
    title: "Enter the school ID",
    detail:
      "On the sign-in screen, enter the school ID: the first part of the school portal's address, yourschool in yourschool.test.colegios.in. Your school, or the Colegios team for a demo, gives it to you.",
  },
  {
    title: "Sign in",
    detail:
      "Choose Staff or Parent and sign in with the same login as the school portal. Allow notifications to hear about fee approvals and school notices.",
  },
];

/** Lets search engines read the page as an app listing. No rating: the site has none to show. */
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: demoApp.name,
  operatingSystem: "Android 8.0 or later",
  applicationCategory: "EducationalApplication",
  installUrl: playStoreUrl("structured-data"),
  url: `${site.url}/app`,
  image: `${site.url}${demoApp.icon}`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: { "@type": "Organization", name: site.company, url: site.url },
};

export default function AppPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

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
            <p className="eyebrow">Now on Google Play</p>
            <h1 className="display mt-4">Colegios on your phone.</h1>
          </Reveal>
          <Reveal index={1}>
            <p className="lede mx-auto mt-6">
              {demoApp.name} is the Colegios app for Android, for schools trying Colegios. Fee
              payments open your UPI app with the payment reference filled in, school notices
              arrive as notifications, and receipts save straight to the phone.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="shell grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <PlayStoreCard />
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold">Start in three steps</h2>
            <div className="mt-6">
              <Steps steps={steps} />
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-white/70 p-5">
              <p className="font-semibold text-ink-800">No demo login yet?</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-500">
                Tell us about your school and we will set up a demo school with a staff and a
                parent login, so you can see both sides.
              </p>
              <Link href="/contact" className="btn btn-primary mt-4 w-full sm:w-auto">
                Ask for a demo login
                <ArrowRight size={17} strokeWidth={2.25} />
              </Link>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink-500">
              Installed the app from colegios.in before? Uninstall that copy first: the Google
              Play version is signed by Google Play, so Android will not install it over the
              downloaded one.
            </p>
          </div>
        </div>

        <div className="shell mt-14 max-w-5xl space-y-3 text-center text-sm text-ink-500">
          <p>
            <span className="font-semibold text-ink-700">On iPhone?</span> Colegios works as a web
            app (PWA): open the school portal in Safari, tap Share, then Add to Home Screen. The
            iPhone app is not on the App Store yet; it is coming soon.
          </p>
          <p>
            <span className="font-semibold text-ink-700">Beta:</span> new features before Google
            Play gets them, as an Android APK installed outside the store.{" "}
            <Link href="/app/test" className="font-semibold text-brand-700 hover:underline">
              Get the beta
            </Link>
          </p>
          <p className="text-xs text-ink-400">{playTrademark}</p>
        </div>
      </section>
    </>
  );
}
