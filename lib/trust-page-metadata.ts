import type { Metadata } from "next";
import type { TrustPageDefinition } from "@/data/trust-pages";
import { socialMetadata } from "@/lib/social-metadata";

export function trustPageMetadata(page: TrustPageDefinition): Metadata {
  return {
    title: { absolute: page.metadataTitle },
    description: page.description,
    alternates: {
      canonical: `/${page.slug}`,
    },
    ...socialMetadata({
      title: page.metadataTitle,
      description: page.description,
      path: `/${page.slug}`,
      imageKind: "trust-page",
    }),
  };
}
