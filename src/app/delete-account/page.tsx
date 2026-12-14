import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your Colegios account and what happens to your data.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      eyebrow="Your account"
      title="Delete your account"
      updated="14 December 2026"
      lede="How to have your Colegios account deleted, for staff and for parents, and what is kept afterwards."
    >
      <h2>How to ask</h2>
      <ol>
        <li>
          Email <a href={`mailto:${site.email}?subject=Delete%20my%20account`}>{site.email}</a> with
          the subject &ldquo;Delete my account&rdquo;.
        </li>
        <li>
          Write your <strong>school ID</strong> (the first part of your school&rsquo;s portal
          address, for example <strong>edusphere</strong> in edusphere.colegios.in), your name and
          the <strong>mobile number or email you sign in with</strong>.
        </li>
        <li>
          Send it from that email address, or we will call or message that mobile number to confirm
          it is you.
        </li>
      </ol>
      <p>
        You can also ask your school office: they can close your account themselves. We confirm by
        email or message when the account is deleted, within 30 days of your request.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your sign-in account: you can no longer sign in, in the app or in a browser.</li>
        <li>Your password, notification tokens and saved devices.</li>
        <li>Personal details held only for your account, such as your profile photo.</li>
      </ul>

      <h2>What the school keeps</h2>
      <p>
        Some records belong to the school and stay with it after your account is deleted, because
        the school must keep them by law or for its own records: for example fee receipts and
        payments, results and mark sheets, attendance, and staff employment records. They are kept
        only as long as the school needs them, and then deleted.
      </p>
      <p>
        Deleting a parent&rsquo;s account does not delete the child&rsquo;s school records. To have
        those removed, speak to the school.
      </p>

      <p>
        Read the <Link href="/privacy">privacy policy</Link> for everything we keep and why.
      </p>
    </LegalPage>
  );
}
