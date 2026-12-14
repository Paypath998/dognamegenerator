import type { Metadata } from "next";
import type { TrustPageDefinition } from "@/data/trust-pages";

export function trustPageMetadata(page: TrustPageDefinition): Metadata {
  return {
    title: { absolute: page.metadataTitle },
    description: page.description,
    alternates: {
      canonical: `/${page.slug}`,
    },
  };
}
