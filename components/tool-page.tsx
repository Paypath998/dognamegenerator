import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { HeroTool } from "@/components/hero-tool";
import { PawMark } from "@/components/paw-mark";
import { StructuredData } from "@/components/structured-data";
import { ToolIllustration } from "@/components/tool-illustration";
import {
  getCompanionExamples,
  getToolExamples,
  type ToolPageDefinition,
} from "@/data/tool-pages";
import { getToolDepthSections } from "@/data/tool-depth";
import { TOOL_ROUTES } from "@/lib/tool-routes";
import {
  howToSchema,
  itemListSchema,
  webApplicationSchema,
} from "@/lib/schema";

const siteUrl = "https://dognamegenerator.online";

export function ToolPage({ page }: { page: ToolPageDefinition }) {
  const examples = getToolExamples(page);
  const otherTools = TOOL_ROUTES.filter((tool) => tool.href !== page.href);
  const schemas = [
    webApplicationSchema({
      name: page.heading,
      url: `${siteUrl}${page.href}`,
      description: page.metaDescription,
    }),
    howToSchema(`How to use the ${page.heading.toLowerCase()}`, page.steps),
    itemListSchema(
      page.examplesHeading,
      examples.map((example) => ({ name: example.name })),
    ),
  ];

  return (
    <>
      <StructuredData data={schemas} />
      <HeroTool
        description={page.heroDescription}
        heading={page.heading}
        initialFilters={page.initialFilters}
        key={page.key}
        pageKey={page.key}
      />
      <div className="content-width tool-breadcrumbs">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: page.heading },
          ]}
        />
      </div>
      <article className="content-width tool-page-content">
        <section
          aria-labelledby={`${page.key}-overview-title`}
          className="tool-content-section tool-overview"
          id={`${page.key}-overview`}
        >
          <h2 id={`${page.key}-overview-title`}>{page.overviewHeading}</h2>
          <p className="tool-answer-first">{page.overview[0]}</p>
          <p>{page.overview[1]}</p>
          <p className="tool-updated">{page.updatedLabel}</p>
        </section>

        <section
          aria-labelledby={`${page.key}-benefits-title`}
          className="tool-content-section"
          id={`${page.key}-benefits`}
        >
          <h2 id={`${page.key}-benefits-title`}>Benefits of a focused name search</h2>
          <div className="tool-benefit-grid">
            {page.benefits.map((benefit) => (
              <article className="tool-benefit-card" key={benefit.title}>
                <ToolIllustration
                  alt={benefit.alt}
                  kind={benefit.illustration}
                />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby={`${page.key}-howto-title`}
          className="tool-content-section"
          id={`${page.key}-how-to`}
        >
          <h2 id={`${page.key}-howto-title`}>
            How to use the {page.heading.toLowerCase()}
          </h2>
          <p>{page.howToIntro}</p>
          <ol className="tool-step-list">
            {page.steps.map((step, index) => (
              <li className="tool-step" key={step.name}>
                <span aria-hidden="true" className="tool-step-number">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby={`${page.key}-method-title`}
          className="tool-content-section"
          id={`${page.key}-naming-method`}
        >
          <h2 id={`${page.key}-method-title`}>A practical naming method</h2>
          {page.method.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section
          aria-labelledby={`${page.key}-examples-title`}
          className="tool-content-section"
          id={`${page.key}-examples`}
        >
          <h2 id={`${page.key}-examples-title`}>{page.examplesHeading}</h2>
          <p>{page.examplesIntro}</p>
          <p>
            For curated lists, see our{" "}
            <Link href="/blog/girl-dog-names-sweet-strong-and-stylish-ideas">
              girl dog names list
            </Link>{" "}
            and{" "}
            <Link href="/blog/how-long-should-a-dog-name-be">
              how long a dog name should be
            </Link>
            .
          </p>
          <div
            aria-label={`${page.examplesHeading} table`}
            className="tool-table-scroll"
            role="region"
            tabIndex={0}
          >
            <table className="tool-examples-table">
              <caption className="visually-hidden">{page.examplesHeading}</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Style note</th>
                  <th scope="col">Gender</th>
                  <th scope="col">Life stage</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((example) => (
                  <tr key={example.name}>
                    <th scope="row">{example.name}</th>
                    <td>{example.meaning}</td>
                    <td>
                      {example.gender === "unisex"
                        ? "Unisex"
                        : example.gender === "female"
                          ? "Female"
                          : "Male"}
                    </td>
                    <td>
                      {example.stage === "any"
                        ? "Any age"
                        : example.stage === "puppy"
                          ? "Puppy"
                          : "Adult"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {getToolDepthSections(page.key).map((section, index) => (
          <section
            aria-labelledby={`${page.key}-deep-${index}-title`}
            className="tool-content-section tool-depth-section"
            key={section.heading}
          >
            <h2 id={`${page.key}-deep-${index}-title`}>{section.heading}</h2>
            <h3>{section.subheading}</h3>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <section
          aria-labelledby={`${page.key}-accuracy-title`}
          className="tool-content-section"
          id={`${page.key}-name-fit`}
        >
          <h2 id={`${page.key}-accuracy-title`}>How the filters fit your search</h2>
          {page.accuracy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section
          aria-labelledby={`${page.key}-details-title`}
          className="tool-content-section"
          id={`${page.key}-details`}
        >
          <h2 id={`${page.key}-details-title`}>Details and name relationships</h2>
          {page.relationships.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {page.companionIdeas && (
            <div className="companion-ideas">
              <h3>Ideas for cats and small pets</h3>
              <p>{page.companionIdeas}</p>
              <ul className="companion-idea-list">
                {getCompanionExamples().map((example) => (
                  <li key={example.name}>
                    <PawMark className="companion-idea-paw" />
                    <span>
                      <strong>{example.name}</strong>
                      <span>{example.meaning}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section
          aria-labelledby={`${page.key}-use-cases-title`}
          className="tool-content-section"
          id={`${page.key}-use-cases`}
        >
          <h2 id={`${page.key}-use-cases-title`}>Ways to use the suggestions</h2>
          <div className="tool-use-case-grid">
            {page.useCases.map((useCase) => (
              <article className="tool-use-case" key={useCase.title}>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby={`${page.key}-more-tools-title`}
          className="tool-content-section"
          id={`${page.key}-more-tools`}
        >
          <h2 id={`${page.key}-more-tools-title`}>More dog and pet name tools</h2>
          <p>
            Each generator starts from a different naming angle. Choose another
            page when a different filter or style would help.
          </p>
          <ul className="tool-more-links">
            {otherTools.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href}>{tool.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby={`${page.key}-faq-title`}
          className="tool-content-section"
          id={`${page.key}-faqs`}
        >
          <h2 id={`${page.key}-faq-title`}>Frequently asked questions</h2>
          <FaqAccordion items={page.faqs} />
        </section>

        <section
          aria-labelledby={`${page.key}-privacy-title`}
          className="tool-content-section"
          id={`${page.key}-privacy`}
        >
          <h2 id={`${page.key}-privacy-title`}>Security and privacy</h2>
          {page.privacy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section
          aria-labelledby={`${page.key}-contact-title`}
          className="tool-content-section tool-contact-section"
          id={`${page.key}-contact`}
        >
          <h2 id={`${page.key}-contact-title`}>Get in touch</h2>
          <p>{page.contact}</p>
          <p>
            <a href="mailto:supportwebmaster899@gmail.com">
              supportwebmaster899@gmail.com
            </a>{" "}
            · <Link href="/write-for-us">Write for Us</Link>
          </p>
        </section>
      </article>
    </>
  );
}
