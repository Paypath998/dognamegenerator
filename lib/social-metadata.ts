import type { Metadata } from "next";

export const SITE_URL = "https://dognamegenerator.online";

export type SocialImageKind =
  | "home"
  | "tool"
  | "blog-index"
  | "blog-post"
  | "trust-page";

type SocialMetadataOptions = {
  title: string;
  description: string;
  path: string;
  imageKind: SocialImageKind;
  type?: "website" | "article";
};

export function socialMetadata({
  title,
  description,
  path,
  imageKind,
  type = "website",
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const image = `${SITE_URL}/og/${imageKind}`;
  const imageAlt = `${title} — Dog Name Generator`;

  return {
    openGraph: {
      type,
      siteName: "Dog Name Generator",
      title,
      description,
      url: `${SITE_URL}${path}`,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
