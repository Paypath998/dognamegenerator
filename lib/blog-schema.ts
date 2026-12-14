import type { BlogPost } from "@/data/blog-posts";
import type { JsonLdValue } from "@/lib/schema";

const siteUrl = "https://dognamegenerator.online";

export function blogIndexSchema(posts: BlogPost[]): JsonLdValue[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Dog Naming Guides",
      url: `${siteUrl}/blog`,
      description:
        "Original practical articles about choosing names for dogs and puppies.",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Dog naming articles",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `${siteUrl}/blog/${post.slug}`,
      })),
    },
  ];
}
