import type { ReactNode } from "react";

import PageHeader from "@/components/PageHeader";

/** A plain reading page (privacy policy, account deletion): a header and one column of text. */
export default function LegalPage({
  eyebrow,
  title,
  lede,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: ReactNode;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lede={lede} />
      <section className="pb-24">
        <div className="shell">
          <article className="max-w-3xl text-[1.0625rem] leading-relaxed text-ink-700 [&_a]:font-semibold [&_a]:text-brand-700 [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:font-display [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink-900 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink-900 [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_strong]:text-ink-900 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
            <p className="text-sm text-ink-500">Last updated: {updated}</p>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
