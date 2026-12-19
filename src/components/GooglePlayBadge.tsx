import Image from "next/image";

import { demoApp, playStoreUrl } from "@/lib/site";

/**
 * Google's official "Get it on Google Play" badge, unmodified, as their brand
 * guidelines require (public/badges/google-play-en.png, from
 * play.google.com/intl/en_us/badges). The artwork carries its own clear space,
 * so `height` is the image box, not the black badge inside it.
 * On an Android phone the link opens the Play Store app on the listing.
 */
export default function GooglePlayBadge({
  placement,
  height = 64,
  className = "",
}: {
  placement: string;
  height?: number;
  className?: string;
}) {
  return (
    <a
      href={playStoreUrl(placement)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get ${demoApp.name} on Google Play`}
      className={`inline-block rounded-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${className}`}
    >
      <Image
        src="/badges/google-play-en.png"
        alt="Get it on Google Play"
        width={646}
        height={250}
        style={{ height, width: "auto" }}
      />
    </a>
  );
}
