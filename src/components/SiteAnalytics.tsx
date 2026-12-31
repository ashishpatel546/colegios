"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/** The product guide is for the team, so its visits would only blur the numbers. */
function beforeSend(event: BeforeSendEvent) {
  return new URL(event.url).pathname.startsWith("/product-guide") ? null : event;
}

function contactChannel(href: string) {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("https://play.google.com/")) return "google_play";
  return null;
}

/**
 * Vercel Web Analytics (no cookies), plus one `contact_clicked` event for every
 * phone, email, WhatsApp and Google Play link on the site. Only the channel is
 * sent, never the link itself. The demo form sends its own event, in ContactPanels.
 */
export default function SiteAnalytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      const channel = link && contactChannel(link.href);
      if (channel) track("contact_clicked", { channel });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <Analytics beforeSend={beforeSend} />;
}
