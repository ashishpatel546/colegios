import type { Metadata } from "next";

/**
 * Title, description, canonical and share card for one page. Without its own
 * openGraph block a page inherits the home page's from the root layout, so a
 * link to /contact shared on WhatsApp would show the home page's title and URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}`;
}): Metadata {
  // Setting openGraph replaces the parent's block whole, image included.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Colegios" };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Colegios",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image], creator: "@appme" },
  };
}
