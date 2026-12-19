import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { femaleToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(femaleToolPage);

export default function FemaleDogNameGeneratorPage() {
  return (
    <>
      <ToolPage page={femaleToolPage} />
      <section className="mx-auto w-full max-w-5xl px-4 pb-12 sm:px-6">
        <p className="text-base leading-7">
          Want more ideas with meanings? Read our guide to{" "}
          <Link
            href="/blog/girl-dog-names-sweet-strong-and-stylish-ideas"
            className="font-semibold underline underline-offset-4"
          >
            sweet, strong and stylish girl dog names
          </Link>
          .
        </p>
      </section>
    </>
  );
}