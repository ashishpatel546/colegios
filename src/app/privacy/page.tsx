import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Colegios and the Colegios Android app handle the personal data of schools, staff, parents and students.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      updated="31 December 2026"
      lede={
        <>
          What data Colegios keeps, why, who else handles it and what you can ask for. It covers
          the school portals at <strong>&lt;school&gt;.colegios.in</strong> and the Colegios
          Android app.
        </>
      }
    >
      <h2>Who we are</h2>
      <p>
        Colegios is a school management system made by {site.company} (&ldquo;we&rdquo;). Each
        school that uses Colegios decides what data it records about its staff, students and
        parents and what it is used for. For that data the school is responsible (under India&rsquo;s
        Digital Personal Data Protection Act, 2023, the data fiduciary), and we process it on the
        school&rsquo;s behalf and on its instructions. For questions about your records, ask your
        school first; you can always write to us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>What we keep</h2>
      <ul>
        <li>
          <strong>Accounts:</strong> name, mobile number, email address (staff), role, and a
          password stored only as a one-way hash.
        </li>
        <li>
          <strong>School records the school enters:</strong> student details such as admission
          number, class, date of birth, guardians, photographs and documents; attendance; marks and
          results; homework; fees, receipts and payment references; staff and HR records; library,
          transport, visitor and pickup records, depending on the modules the school uses.
        </li>
        <li>
          <strong>Payments:</strong> for a fee paid online, the amount, the date and the payment
          reference (for UPI, the 12-digit UTR). We never see or keep card numbers, UPI PINs or
          bank passwords: those stay with your bank, your UPI app or the payment gateway.
        </li>
        <li>
          <strong>Sign-in and security:</strong> the time of each sign-in, the device&rsquo;s IP
          address and browser or app name, kept to protect accounts and investigate misuse.
        </li>
        <li>
          <strong>Notifications:</strong> if you allow notifications, a notification token for your
          browser or phone, so the school&rsquo;s notices reach you.
        </li>
      </ul>

      <h2>This website</h2>
      <p>
        On www.colegios.in we count visits with Vercel Web Analytics: the page, the site you came
        from, your country, and your type of device and browser. We also count taps on our phone,
        email, WhatsApp and Google Play links, and demo requests with the role and topic chosen in
        the form. It uses no cookies, and we do not send it your name, phone number or message.
      </p>

      <h2>The Android app</h2>
      <p>The Colegios app shows your school&rsquo;s portal and adds a few things a browser cannot:</p>
      <ul>
        <li>
          <strong>Camera</strong>, only when you use it: to scan a QR code or take a photo in the
          portal. Pictures are sent only when you save them in the portal.
        </li>
        <li>
          <strong>Notifications</strong>, if you allow them, delivered through Google&rsquo;s
          Firebase Cloud Messaging.
        </li>
        <li>
          <strong>UPI apps:</strong> to pay a fee, the app opens the UPI app you choose and reads
          back only the result and the transaction reference, so the school can match your payment.
        </li>
        <li>
          <strong>Files:</strong> receipts and reports you download are saved to your phone&rsquo;s
          Downloads folder.
        </li>
      </ul>
      <p>
        The app does not read your contacts, messages, call log or location, and it shows no
        advertising.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To run the school&rsquo;s portal and the features the school has switched on.</li>
        <li>To sign you in and keep accounts secure.</li>
        <li>To send the school&rsquo;s notices to you.</li>
        <li>To support the school, fix problems and keep the service running.</li>
      </ul>
      <p>We do not sell personal data, and we do not use it for advertising.</p>

      <h2>Who else handles it</h2>
      <p>We use a small number of service providers, each only for its part of the service:</p>
      <ul>
        <li>
          <strong>Amazon Web Services</strong> (Mumbai region, India): servers, database and file
          storage.
        </li>
        <li>
          <strong>Vercel:</strong> hosting for this website, and its visit counts.
        </li>
        <li>
          <strong>Google Firebase Cloud Messaging:</strong> delivering notifications to the app.
        </li>
        <li>
          <strong>Razorpay:</strong> online fee payments, where the school uses them.
        </li>
        <li>
          <strong>OpenAI:</strong> only when someone uses an AI feature the school has switched on
          (such as the AI assistant or worksheet generation), the text of that request is sent for
          processing.
        </li>
      </ul>
      <p>
        We share data with others only when the law requires it, for example on a valid order from
        a court or a government authority.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep a school&rsquo;s data while the school uses Colegios. Records the school must keep
        by law, such as fee receipts and results, stay for as long as the school needs them. When a
        school stops using Colegios, we return its data on request and then delete it.
      </p>

      <h2>Security</h2>
      <p>
        Data travels over encrypted connections (HTTPS). Each school&rsquo;s data is kept separate
        from every other school&rsquo;s, and every person sees only what their role allows.
      </p>

      <h2>Children</h2>
      <p>
        Students&rsquo; records are entered and managed by their school. Accounts that use the app
        belong to staff and to parents or guardians, not to children.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>See and correct your details: in your profile, or through your school.</li>
        <li>Turn off notifications or camera access at any time in your phone&rsquo;s settings.</li>
        <li>
          Delete your account: see <Link href="/delete-account">how to delete your account</Link>.
        </li>
        <li>
          Questions or complaints: write to <a href={`mailto:${site.email}`}>{site.email}</a>. We
          answer within 30 days.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>
        If this policy changes, we update this page and the date at the top. For a significant
        change we also tell schools directly.
      </p>
    </LegalPage>
  );
}
