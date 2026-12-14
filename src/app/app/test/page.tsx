import type { Metadata } from "next";

import AppLanding from "@/components/AppLanding";

export const metadata: Metadata = {
  title: "Android app (test build)",
  description: "The test build of the Colegios Android app. It opens the test portals.",
  alternates: { canonical: "/app/test" },
  robots: { index: false },
};

/** Short link to share the test build: colegios.in/app/test. */
export default function AppTestPage() {
  return <AppLanding testBuild />;
}
