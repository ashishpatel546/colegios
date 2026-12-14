import type { Metadata } from "next";

import AppLanding from "@/components/AppLanding";

export const metadata: Metadata = {
  title: "Android app",
  description:
    "The Colegios app for parents and staff: your school's portal on Android, with UPI fee payments that open your UPI app, school notices as notifications and receipts saved on the phone.",
  alternates: { canonical: "/app" },
};

export default function AppPage() {
  return <AppLanding />;
}
