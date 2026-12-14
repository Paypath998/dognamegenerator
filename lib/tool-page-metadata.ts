import type { Metadata } from "next";
import type { ToolPageDefinition } from "@/data/tool-pages";

export function createToolPageMetadata(page: ToolPageDefinition): Metadata {
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: page.href,
    },
  };
}
