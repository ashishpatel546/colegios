import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Gift, Mail, Phone } from "lucide-react";
import { moduleGroups, navLinks, playTrademark, pricing, site } from "@/lib/site";
import { AppMeSoftOnDark, ColegiosMark } from "./Brand";
import GooglePlayBadge from "./GooglePlayBadge";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-900 text-brand-100/75">
      {/* The tricolour rail closes the page the same way it opens every section */}
      <div className="h-[3px] w-full bg-gradient-to-r from-saffron-500 via-leaf-500 to-brand-600" />

      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]"
      />

      <div className="shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <ColegiosMark size={48} plate />
              <div className="leading-tight">
                <p className="font-display text-2xl font-extrabold tracking-[-0.04em] text-white">
                  Colegios
                </p>
                <p className="mt-1 font-mono text-[0.5rem] tracking-[0.18em] text-white/55 uppercase">
                  School Management System
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-brand-100/70">
              Full digitisation for Indian schools: admissions, fees, academics, transport, events
              and campus safety on one system, by{" "}
              <AppMeSoftOnDark className="text-[0.95rem]" suffix={null} />.
            </p>

            <div className="mt-7 flex flex-col gap-3 text-[0.95rem]">
              {site.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="group inline-flex w-fit items-center gap-3 text-brand-100/80 transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/8 ring-1 ring-white/12 transition-colors group-hover:bg-white/14">
                    <Phone size={15} className="text-brand-200" />
                  </span>
                  <span className="tnum">{phone}</span>
                </a>
              ))}
              {[site.email, site.supportEmail].map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="group inline-flex w-fit items-center gap-3 text-brand-100/80 transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/8 ring-1 ring-white/12 transition-colors group-hover:bg-white/14">
                    <Mail size={15} className="text-brand-200" />
                  </span>
                  {email}
                </a>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/45 uppercase">
                Get the app
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <GooglePlayBadge placement="footer" height={56} className="-ml-1.5" />
                <Link
                  href="/app/test"
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/12 hover:text-white"
                >
                  <Download size={15} className="text-brand-200" aria-hidden />
                  Beta · Android APK
                </Link>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-100/60">
                <span className="font-semibold text-brand-100/80">iPhone:</span> works as a web app
                (PWA). Open your school portal in Safari, tap Share, then Add to Home Screen. Not on
                the App Store yet; coming soon.
              </p>
            </div>
          </div>

          <nav aria-label="Pages">
            <h2 className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/45 uppercase">
              Pages
            </h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-underline text-brand-100/75 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/school-management-software"
                  className="link-underline text-brand-100/75 transition-colors hover:text-white"
                >
                  School management software
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Features">
            <h2 className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/45 uppercase">
              Features
            </h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {moduleGroups.map((group) => (
                <li key={group.id}>
                  <Link
                    href={`/features#${group.id}`}
                    className="link-underline text-brand-100/75 transition-colors hover:text-white"
                  >
                    {group.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/security"
                  className="link-underline text-brand-100/75 transition-colors hover:text-white"
                >
                  QR ID and pickup
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/45 uppercase">
              See it in your school
            </h2>
            <p className="font-display mt-5 text-xl leading-snug font-bold text-white">
              Your whole school, on one screen, from {pricing.from} per student a month.
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-brand-100/70">
              Tell us how your school runs. We will show you Colegios working with your own classes
              and fee structure, usually within the week.
            </p>
            <Link
              href="/#offers"
              className="group mt-5 flex w-fit items-center gap-2 rounded-full bg-white/8 px-3.5 py-2 text-sm font-semibold text-saffron-300 ring-1 ring-white/12 transition-colors hover:bg-white/14"
            >
              <Gift size={15} />
              Four premium modules free right now
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/contact" className="btn btn-primary mt-6 w-full sm:w-auto">
              Book a demo
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-5 border-t border-white/10 pt-8 text-sm sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <p className="text-brand-100/55">
              © {year} Colegios. A product of{" "}
              <AppMeSoftOnDark className="text-sm" suffix="Private Limited" />.
            </p>
            <p className="flex gap-4 text-brand-100/55">
              <Link href="/privacy" className="link-underline transition-colors hover:text-white">
                Privacy policy
              </Link>
              <Link href="/delete-account" className="link-underline transition-colors hover:text-white">
                Delete your account
              </Link>
            </p>
            <p className="text-xs text-brand-100/45">{playTrademark}</p>
          </div>
          <a
            href={site.parentSite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-semibold text-white/85 transition-colors hover:bg-white/12 hover:text-white"
          >
            appme.in
            <ArrowUpRight size={14} strokeWidth={2.25} />
          </a>
        </div>
      </div>
    </footer>
  );
}
