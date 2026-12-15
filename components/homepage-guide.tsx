import { homepageGuideSections } from "@/data/homepage-guide";

export function HomepageGuide() {
  return (
    <article aria-label="Dog naming guide" className="content-width homepage-longform">
      {homepageGuideSections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <h3>{section.subheading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
