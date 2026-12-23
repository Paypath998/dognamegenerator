import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StructuredData } from "@/components/structured-data";
import { socialMetadata, SITE_URL } from "@/lib/social-metadata";
import { webPageSchema } from "@/lib/schema";

const title = "Page Not Found | DogNameGen";
const description =
  "This DogNameGen page could not be found. Return to the dog name tool or browse the dog-naming guides to continue exploring.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: true },
  ...socialMetadata({
    title,
    description,
    path: "/404",
    imageKind: "trust-page",
  }),
};

export default function NotFound() {
  return (
    <>
      <StructuredData
        data={webPageSchema({
          name: title,
          url: `${SITE_URL}/404`,
          description,
        })}
      />
      <article className="content-width not-found-page">
        <Breadcrumbs
          items={[{ name: "Home", url: "/" }, { name: "Page Not Found" }]}
        />
        <h1>We could not find that page</h1>
        <p>
          The address may have changed or may not exist. You can return to the
          dog-name tool or browse the naming guides.
        </p>
        <div className="not-found-links">
          <Link href="/">Open the dog name tool</Link>
          <Link href="/blog">Browse dog-naming guides</Link>
          <Link href="/puppy-name-generator">Puppy name generator</Link>
          <Link href="/female-dog-name-generator">Female dog names</Link>
          <Link href="/male-dog-name-generator">Male dog names</Link>
          <Link href="/blog/girl-dog-names-sweet-strong-and-stylish-ideas">
            Girl dog names list
          </Link>
          <Link href="/blog/how-long-should-a-dog-name-be">
            How long should a dog name be?
          </Link>
        </div>
      </article>
    </>
  );
}
