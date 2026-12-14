import Image from "next/image";
import { blogIllustrationDataUrl } from "@/lib/blog-illustrations";
import type { BlogIllustrationKind } from "@/data/blog-posts";

type BlogIllustrationProps = {
  alt: string;
  caption: string;
  kind: BlogIllustrationKind;
  loading?: "eager" | "lazy";
};

export function BlogIllustration({
  alt,
  caption,
  kind,
  loading = "lazy",
}: BlogIllustrationProps) {
  return (
    <figure className="blog-illustration">
      <Image
        alt={alt}
        height={360}
        loading={loading}
        src={blogIllustrationDataUrl(kind)}
        unoptimized
        width={760}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
