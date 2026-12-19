import Link from "next/link";

import AppDownload from "@/components/AppDownload";
import Reveal from "@/components/Reveal";
import Steps from "@/components/Steps";

const steps = [
  {
    title: "Download the app",
    detail:
      "Tap Download on your Android phone. If the phone warns that the file might be harmful, tap Download anyway: the file comes from Colegios.",
  },
  {
    title: "Allow installs from your browser",
    detail:
      "Open the downloaded file. The first time, Android says it can't install apps from this source: tap Settings, turn on Allow from this source, then go back. This is needed once, because the app is not from the Play Store.",
  },
  {
    title: "Install it",
    detail:
      "Tap Install. If Google Play Protect asks about an unknown app, tap More details, then Install anyway.",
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

/** The body of /app and /app/test: the same page, for the real or the test build. */
export default function AppLanding({ testBuild = false }: { testBuild?: boolean }) {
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
            <p className="eyebrow">{testBuild ? "Test build" : "For parents and staff"}</p>
            <h1 className="display mt-4">The Colegios app.</h1>
          </Reveal>
          <Reveal index={1}>
            <p className="lede mx-auto mt-6">
              {testBuild
                ? "The test build of the app, for trying new features before schools get them. It opens the test portals (yourschool.test.colegios.in), not your school's live portal."
                : "Your school's portal on your Android phone. Fee payments open your UPI app directly and the payment reference is filled in for you, school notices arrive as notifications, and receipts save straight to the phone."}
            </p>
          </Reveal>
          {testBuild && (
            <Reveal index={2}>
              <p className="mx-auto mt-6 max-w-xl rounded-2xl border border-brand-100 bg-white/80 px-5 py-3 text-[0.9375rem] text-ink-600">
                The same app is on Google Play as Colegios Demo, with no security warnings to tap
                through.{" "}
                <Link href="/app" className="font-semibold text-brand-700 hover:underline">
                  Get it from Google Play
                </Link>
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="shell grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <AppDownload testBuild={testBuild} />
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold">Install in five steps</h2>
            <div className="mt-6">
              <Steps steps={steps} />
            </div>
            <p className="mt-8 text-[0.9375rem] leading-relaxed text-ink-500">
              The app keeps itself up to date: when a new version is out it asks before
              updating, and you can check any time under Profile, Check for updates. The first
              update asks once more to allow installs, this time from the Colegios app.
            </p>
          </div>
        </div>

        <p className="shell mt-14 max-w-5xl text-center text-sm text-ink-500">
          {testBuild ? (
            <>
              Not testing builds?{" "}
              <Link href="/app" className="font-semibold text-brand-700 hover:underline">
                Get Colegios Demo from Google Play
              </Link>
            </>
          ) : (
            <>
              Testing the app?{" "}
              <Link href="/app/test" className="font-semibold text-brand-700 hover:underline">
                Get the test build at colegios.in/app/test
              </Link>
            </>
          )}
        </p>
      </section>
    </>
  );
}
