import type { Metadata } from "next";
import type { ToolPageDefinition } from "@/data/tool-pages";
import { socialMetadata } from "@/lib/social-metadata";

export function createToolPageMetadata(page: ToolPageDefinition): Metadata {
  const title = `${page.seoTitle} | DogNameGen`;

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: page.href,
    },
    ...socialMetadata({
      title,
      description: page.metaDescription,
      path: page.href,
      imageKind: "tool",
    }),
  };
}
