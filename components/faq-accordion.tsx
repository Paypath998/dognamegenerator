"use client";

import { useState } from "react";
import { faqPageSchema, type FaqItem } from "@/lib/schema";
import { StructuredData } from "@/components/structured-data";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="faq-list">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index + 1}`;

          return (
            <section className="faq-item" key={item.question}>
              <h3 className="faq-heading">
                <button
                  aria-controls={answerId}
                  aria-expanded={isOpen}
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="faq-toggle">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                aria-hidden={!isOpen}
                className="faq-answer"
                data-open={isOpen}
                id={answerId}
                inert={!isOpen}
              >
                <div className="faq-answer-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <StructuredData data={faqPageSchema(items)} />
    </>
  );
}
