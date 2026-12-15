import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { StructuredData } from "@/components/structured-data";
import type {
  TrustPageDefinition,
  TrustPageLink,
} from "@/data/trust-pages";
import { webPageSchema } from "@/lib/schema";
import { DogPhotoImage } from "@/components/dog-photo";
import { aboutDogPhoto } from "@/lib/dog-photos";

const siteUrl = "https://dognamegenerator.online";

function PageLink({ link }: { link: TrustPageLink }) {
  if (link.href.startsWith("/")) {
    return <Link href={link.href}>{link.label}</Link>;
  }

  return <a href={link.href}>{link.label}</a>;
}

export function TrustPage({ page }: { page: TrustPageDefinition }) {
  return (
    <>
      <StructuredData
        data={webPageSchema({
          name: page.heading,
          url: `${siteUrl}/${page.slug}`,
          description: page.description,
        })}
      />
      <article className="content-width trust-page">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: page.heading },
          ]}
        />
        <header className="trust-page-header">
          <h1>{page.heading}</h1>
          <p className="trust-page-intro">{page.intro}</p>
          {page.slug === "about" && (
            <figure className="trust-feature-photo">
              <DogPhotoImage
                photo={aboutDogPhoto}
                priority
                sizes="(max-width: 700px) 100vw, 900px"
              />
            </figure>
          )}
        </header>
        {page.sections.map((section, index) => {
          const sectionId = `trust-${page.slug}-${index + 1}`;

          return (
            <section
              aria-labelledby={sectionId}
              className="trust-page-section"
              key={section.heading}
            >
              <h2 id={sectionId}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="trust-page-list">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className="trust-page-links">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <PageLink link={link} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
        {page.faqs && (
          <section
            aria-labelledby={`trust-${page.slug}-faq-title`}
            className="trust-page-section trust-page-faq"
          >
            <h2 id={`trust-${page.slug}-faq-title`}>
              Frequently asked questions
            </h2>
            <FaqAccordion items={page.faqs} />
          </section>
        )}
        <section
          aria-labelledby={`trust-${page.slug}-related-title`}
          className="trust-page-section trust-page-related"
        >
          <h2 id={`trust-${page.slug}-related-title`}>Explore related pages</h2>
          <ul className="trust-page-links">
            {page.relatedLinks.map((link) => (
              <li key={link.href}>
                <PageLink link={link} />
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
