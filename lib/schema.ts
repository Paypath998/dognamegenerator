export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type BreadcrumbItem = {
  name: string;
  url?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

type PageSchemaOptions = {
  name: string;
  url: string;
  description: string;
};

const siteUrl = "https://dognamegenerator.online";

export function websiteSchema(): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dog Name Generator",
    alternateName: "DogNameGen",
    url: siteUrl,
  };
}

export function organizationSchema(): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dog Name Generator",
    alternateName: "DogNameGen",
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    email: "supportwebmaster899@gmail.com",
    founder: {
      "@type": "Person",
      name: "Tahir Faheem",
      url: `${siteUrl}/about`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "supportwebmaster899@gmail.com",
      url: `${siteUrl}/contact`,
    },
  };
}

export function webPageSchema({
  name,
  url,
  description,
}: PageSchemaOptions): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url,
    description,
  };
}

export function webApplicationSchema({
  name,
  url,
  description,
}: PageSchemaOptions): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url,
    description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
  };
}

export function breadcrumbListSchema(items: BreadcrumbItem[]): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: new URL(item.url, siteUrl).toString() } : {}),
    })),
  };
}

export function faqPageSchema(items: FaqItem[]): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function howToSchema(
  name: string,
  steps: Array<{ name: string; text: string }>,
): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function itemListSchema(
  name: string,
  items: Array<{ name: string; url?: string }>,
): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: new URL(item.url, siteUrl).toString() } : {}),
    })),
  };
}

export function blogPostingSchema({
  name,
  url,
  description,
  image,
  datePublished,
  dateModified,
}: PageSchemaOptions & {
  image: string;
  datePublished: string;
  dateModified: string;
}): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: name,
    url,
    description,
    image,
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: "Tahir Faheem",
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Dog Name Generator",
      alternateName: "DogNameGen",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
      },
    },
  };
}
