import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Steps from "@/components/Steps";
import { pageMetadata } from "@/lib/seo";
import { moduleCount, moduleGroups, pricing, site } from "@/lib/site";

const path = "/school-management-software";

export const metadata = pageMetadata({
  title: "School Management Software India: Price, Features",
  description:
    "What school management software does, what it costs in India and what to ask a vendor. See Colegios pricing with a worked example, then book a demo.",
  path,
});

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const exampleStudents = 2500;
const exampleMonth = rupees.format(exampleStudents * pricing.fromValue);
const exampleYear = rupees.format(exampleStudents * pricing.fromValue * 12);

/** Questions for any vendor, each with our own answer. Keep the answers in line with site.ts. */
const checklist = [
  {
    question: "What is the full price for our school, in writing?",
    why: "Ask about GST, the billing cycle, setup, training and any charge per SMS. A low monthly rate can hide all five.",
    answer: `Colegios starts at ${pricing.from} ${pricing.unit} before GST, on the terms shown above. Your own quote comes in writing.`,
  },
  {
    question: "Will it follow our fee structure?",
    why: "Bring a real case to the demo: a sibling discount, a part payment and a late fine on the same student.",
    answer:
      "Monthly, quarterly, term and annual heads can sit on one student, with concessions, fines and part payments.",
  },
  {
    question: "Can we take our data out?",
    why: "Ask to see the export, and check whether it gives you what your board and UDISE+ returns need.",
    answer:
      "Your school owns its data and can export it at any time. Bring your return formats to the demo and we will go through them with you.",
  },
  {
    question: "What happens when the internet goes down?",
    why: "Dismissal does not wait for a router. Ask which parts keep working offline.",
    answer:
      "QR ID cards are verified on the scanning device, so the gate keeps working. Scans sync when the connection returns.",
  },
  {
    question: "Who can see what?",
    why: "Student records are personal data. A class teacher should not be able to open the payroll.",
    answer: "Access follows the role: teacher, accountant and trustee each see only what they should.",
  },
  {
    question: "How do parents get updates?",
    why: "Ask what parents need to install, and whether each message costs the school money.",
    answer:
      "Live attendance updates arrive in the app at no extra cost. It is an Android app, and a web app on iPhone.",
  },
];

const goLive = [
  {
    title: "Show us how the school runs",
    detail:
      "A demo starts with your fee heads, your grading scheme and the job that takes your office the longest.",
  },
  {
    title: "We bring your records in",
    detail: "Existing student, staff and fee data is imported, so the office does not type it again.",
  },
  {
    title: "We match your setup",
    detail: "Fee heads, grading and report cards are configured to follow what you already do.",
  },
  {
    title: "Your staff learn their own part",
    detail:
      "Teachers, the office and the gate are each trained on the modules they will use. Plan for two to four weeks in all.",
  },
];

const questions = [
  {
    q: "What is school management software?",
    a: "It is one system for the records and daily work of a school: admissions, attendance, fees, exams, staff and messages to parents. It replaces separate registers and spreadsheets, so a student's details are entered once and used everywhere.",
  },
  {
    q: "Is a school ERP the same as school management software?",
    a: "In practice, yes. Vendors in India use both names for the same kind of product. ERP usually suggests that finance, payroll and inventory are included along with academics. Compare the list of modules, not the label.",
  },
  {
    q: "Can it make our school fully digital?",
    a: "That is what Colegios is built for. Beyond office records it covers class attendance, gate entry, student pickup, visitors, the school bus, stock, payroll and updates to parents. Most schools should not switch everything on in one go: begin with the registers that cost you the most time, then add the rest.",
  },
  {
    q: "How much does school management software cost in India?",
    a: `Vendors charge per student, per year or as a one-time licence, so compare the full yearly cost with GST. Colegios starts at ${pricing.from} ${pricing.unit} on annual billing for schools with more than 2,000 students, before GST. Smaller schools get a quote based on enrolment and modules.`,
  },
  {
    q: "Is there free school management software?",
    a: "Some vendors offer free plans, and there are open-source systems you can host yourself. Check the student limit, who takes the backups and who helps when something breaks on fee day. Colegios is a paid product, with four premium modules free until the end of your first billing period.",
  },
  {
    q: "Does it work for a small school?",
    a: "Yes. Colegios needs a minimum of 50 students. You can switch on only the modules you need now and add others later.",
  },
];

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "School management software",
      item: `${site.url}${path}`,
    },
  ],
};

export default function SchoolManagementSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <PageHeader
        eyebrow="A guide for Indian schools"
        title={
          <>
            School management software <span className="text-brand-600">in India</span>
          </>
        }
        lede="School management software keeps admissions, attendance, fees, exams and parent updates in one system. This page covers what it should do, what it costs, and what to ask before you sign. We make one, Colegios, to digitise the whole school and not only the office, so we answer the same questions ourselves."
        aside={
          <div className="card overflow-hidden p-6">
            <p className="eyebrow">Colegios plans from</p>
            <p className="font-display tnum mt-3 text-5xl font-extrabold tracking-[-0.04em] text-brand-900">
              {pricing.from}
            </p>
            <p className="mt-2 font-semibold text-ink-600">{pricing.unit}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Annual billing, more than 2,000 students, before GST.
            </p>
            <Link href="/contact" className="btn btn-primary mt-5 w-full">
              Book a demo
              <ArrowRight size={17} strokeWidth={2.25} />
            </Link>
          </div>
        }
      />

      <section id="features" className="section scroll-mt-28 border-y border-line bg-white/60">
        <div className="shell">
          <SectionHeading
            title="What school management software should cover"
            lede={`The parts matter less than whether they share one record. When they do, a new admission is already on the class register and the fee ledger. Colegios has ${moduleCount} modules in five groups.`}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {moduleGroups.map((group, index) => (
              <Reveal key={group.id} index={index}>
                <div className="card h-full p-7">
                  <h3 className="font-display text-xl font-bold">{group.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-500">{group.intent}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-700">
                    {group.modules.map((module) => module.name).join(" · ")}
                  </p>
                  <Link
                    href={`/features#${group.id}`}
                    className="link-underline mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
                  >
                    See {group.title.toLowerCase().replace(/^ai\b/, "AI")}
                    <ArrowUpRight size={14} strokeWidth={2.25} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="price" className="section scroll-mt-28">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            title="What it costs"
            lede="Vendors in India charge per student, per year or as a one-time licence. To compare them, turn every quote into one number: the total for a year, with GST and setup included."
          />
          <Reveal index={1}>
            <div className="card overflow-hidden p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold">
                Example: a school with {exampleStudents.toLocaleString("en-IN")} students
              </h3>
              <dl className="mt-5 divide-y divide-line text-[0.9375rem]">
                {[
                  ["Starting price", `${pricing.from} ${pricing.unit}`],
                  ["Per month", exampleMonth],
                  ["Per year, before GST", exampleYear],
                ].map(([term, value]) => (
                  <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                    <dt className="text-ink-500">{term}</dt>
                    <dd className="tnum font-semibold text-ink-900">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">{pricing.note}</p>
              <Link
                href="/#offers"
                className="link-underline mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
              >
                See the current offer
                <ArrowUpRight size={14} strokeWidth={2.25} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-to-choose" className="section scroll-mt-28 border-y border-line bg-white/60">
        <div className="shell">
          <SectionHeading
            title="Six questions to ask any vendor"
            lede="Use these with every company you speak to, including us."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {checklist.map((item, index) => (
              <Reveal key={item.question} index={index % 2}>
                <div className="card flex h-full flex-col p-7">
                  <h3 className="font-display text-lg leading-snug font-bold">{item.question}</h3>
                  <p className="mt-2 mb-5 text-[0.9375rem] leading-relaxed text-ink-500">{item.why}</p>
                  <p className="mt-auto border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-ink-700">
                    <strong className="text-brand-700">Colegios:</strong> {item.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[0.9375rem] text-ink-500">
            More on gates, ID cards and dismissal:{" "}
            <Link href="/security" className="link-underline font-semibold text-brand-700">
              how campus safety works
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="going-live" className="section scroll-mt-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            title="Moving from registers and spreadsheets"
            lede="Changing systems worries schools more than the price does. This is how a move to Colegios goes."
          />
          <Steps steps={goLive} />
        </div>
      </section>

      <section id="faq" className="section scroll-mt-28 border-t border-line bg-white/60">
        <div className="shell max-w-4xl">
          <SectionHeading title="Common questions" align="center" className="mb-12" />
          <Faq items={questions} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
