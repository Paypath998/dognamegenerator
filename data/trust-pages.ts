import type { FaqItem } from "@/lib/schema";

export type TrustPageLink = {
  label: string;
  href: string;
};

export type TrustPageSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: TrustPageLink[];
};

export type TrustPageDefinition = {
  slug: string;
  heading: string;
  metadataTitle: string;
  description: string;
  intro: string;
  sections: TrustPageSection[];
  relatedLinks: TrustPageLink[];
  faqs?: FaqItem[];
};

const aboutPage: TrustPageDefinition = {
  slug: "about",
  heading: "About Us",
  metadataTitle: "About Us | DogNameGen",
  description:
    "Learn who runs DogNameGen, why the dog-name tool exists, and how its name ideas and category labels are organized for people choosing a companion.",
  intro:
    "DogNameGen offers a browser-based dog-name generator and practical guides to help people explore names for a new companion.",
  sections: [
    {
      heading: "Who runs DogNameGen?",
      paragraphs: [
        "DogNameGen is run by Tahir Faheem under the Web Master Team name. The site brings together a name tool and original dog-naming guidance.",
      ],
    },
    {
      heading: "Why the tool exists",
      paragraphs: [
        "Choosing a name can feel easier when you can browse ideas by a few useful filters, then say your shortlist aloud in everyday situations. The generator is a starting point for brainstorming; it does not make the decision for you.",
        "Our guides cover practical questions about choosing and using a name. The goal is to make the process clearer without suggesting there is one correct name for every dog.",
      ],
    },
    {
      heading: "How name ideas are curated",
      paragraphs: [
        "The local name list is organized with short style notes and labels used by the filters, including gender, life stage, size, personality, and style. These labels help with browsing; they are not rules about a dog's identity or temperament.",
        "Name meanings and associations can vary across languages, sources, and families. Treat short descriptions as inspiration, and check a name's origin independently if that detail matters to you.",
        "In December 2026 the list was cleaned up after a site audit: two-part compound names were removed, and every result now carries an honest style note describing its feel and fit instead of a claimed meaning. The blog guides were also expanded with real curated name lists so each list post actually contains names.",
        "Tahir Faheem builds and maintains DogNameGen as part of the Web Master Team's tool websites. He is not a veterinarian or dog trainer, and the site does not give pet-care, health, or training advice; for those questions, ask a qualified professional.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "Read how to choose a name", href: "/blog/how-to-choose-the-perfect-name-for-your-dog" },
    { label: "Explore puppy name ideas", href: "/puppy-name-generator" },
    { label: "Browse all dog-naming guides", href: "/blog" },
  ],
  faqs: [
    {
      question: "Who runs DogNameGen?",
      answer:
        "DogNameGen is run by Tahir Faheem under the Web Master Team name.",
    },
    {
      question: "How are names organized in the generator?",
      answer:
        "Name ideas are stored in a local list with short style notes and categories used by the filters, such as life stage, size, personality, and style.",
    },
    {
      question: "Are the name style notes definitive meanings?",
      answer:
        "No. The notes describe style and feel, not etymology. Meanings and associations can differ by language and source, so use the notes as inspiration and verify an origin independently when it matters.",
    },
  ],
};

const contactPage: TrustPageDefinition = {
  slug: "contact",
  heading: "Contact Us",
  metadataTitle: "Contact Us | DogNameGen",
  description:
    "Contact DogNameGen with feedback, questions, or corrections. Email supportwebmaster899@gmail.com; use the provided WhatsApp link for development or marketing.",
  intro:
    "For questions about DogNameGen, feedback on a page, or a correction to a name note, use the contact details below.",
  sections: [
    {
      heading: "Email",
      paragraphs: [
        "Email supportwebmaster899@gmail.com. If you are writing about a specific page, include its URL and a short description of your question or suggestion.",
      ],
      links: [
        {
          label: "Email supportwebmaster899@gmail.com",
          href: "mailto:supportwebmaster899@gmail.com",
        },
      ],
    },
    {
      heading: "Development or marketing inquiries",
      paragraphs: [
        "The WhatsApp contact is for development or marketing inquiries. For site feedback, corrections, or general questions, email is the best place to start.",
      ],
      links: [
        {
          label: "WhatsApp for development or marketing",
          href: "https://api.whatsapp.com/send?phone=923014077533",
        },
      ],
    },
    {
      heading: "What to include",
      paragraphs: [
        "Please include enough context to identify the page or issue. Do not send sensitive personal, payment, or account information.",
        "Response times can vary, and no specific response window is promised.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "About DogNameGen", href: "/about" },
    { label: "Read the privacy policy", href: "/privacy-policy" },
    { label: "Browse dog-naming guides", href: "/blog" },
  ],
};

const privacyPage: TrustPageDefinition = {
  slug: "privacy-policy",
  heading: "Privacy Policy",
  metadataTitle: "Privacy Policy | DogNameGen",
  description:
    "Learn what DogNameGen stores in your browser, how favorites and sound preferences work, and whether analytics, advertising, or tracking cookies are in use.",
  intro:
    "This policy describes the data handling in the current DogNameGen site. It will be updated if the site's data practices change.",
  sections: [
    {
      heading: "Favorites and sound preference",
      paragraphs: [
        "Saved favorite names and the sound setting (whether optional sound is enabled) are stored in your browser's localStorage so they can remain available on that browser. The current site does not send these preferences to a DogNameGen account or store them on its application server.",
        "You can remove these saved values by clearing this site's browser storage. Anyone who can access your browser profile may also be able to access locally saved favorites.",
      ],
    },
    {
      heading: "Accounts and name generation",
      paragraphs: [
        "DogNameGen does not require an account. Name filtering and generation use the site's local name data in your browser; the names you explore are not submitted to a DogNameGen account.",
      ],
    },
    {
      heading: "Cookies, analytics, and advertising",
      paragraphs: [
        "Analytics and AdSense have not been added to the current site, and it does not currently use analytics or advertising cookies. If analytics or advertising cookies are introduced, this policy will be updated and an appropriate consent choice will be provided before those cookies are used.",
      ],
    },
    {
      heading: "Contact and policy updates",
      paragraphs: [
        "The website host may process basic technical request information to deliver and protect the site. If you choose to use an email or messaging link, that service handles the interaction under its own privacy terms.",
        "For a privacy question, contact supportwebmaster899@gmail.com. This policy was last updated December 14, 2026.",
      ],
      links: [
        {
          label: "Email supportwebmaster899@gmail.com",
          href: "mailto:supportwebmaster899@gmail.com",
        },
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "Read the Terms of Use", href: "/terms" },
    { label: "Contact DogNameGen", href: "/contact" },
    { label: "Browse dog-naming guides", href: "/blog" },
  ],
};

const termsPage: TrustPageDefinition = {
  slug: "terms",
  heading: "Terms of Use",
  metadataTitle: "Terms of Use | DogNameGen",
  description:
    "Read DogNameGen's terms for using name suggestions, including acceptable use, checking local rules, and understanding that results are not guarantees.",
  intro:
    "By using DogNameGen, you agree to use the site's tools and information responsibly. These terms apply to the current name generator and published guidance.",
  sections: [
    {
      heading: "Name suggestions are starting points",
      paragraphs: [
        "The generator offers ideas from a local name list. Suggestions, category labels, and short meaning notes may not fit every dog or reflect every cultural or linguistic use, and we do not guarantee a particular result or outcome.",
        "Before choosing a name, check relevant local registration or community rules and consider how your dog responds when you say it in a calm, positive setting. You are responsible for the name you choose and how you use it.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: [
        "You may use the site to explore names and read its guidance for lawful, personal purposes. Do not use the site in a way that is unlawful, disrupts its operation, or attempts to interfere with other visitors' access.",
      ],
    },
    {
      heading: "Site information and availability",
      paragraphs: [
        "The site's content is provided for general information and may be corrected or changed over time. DogNameGen does not guarantee that every description is complete for every situation or that the site will always be available without interruption.",
        "For the limits of the naming guidance, read the Disclaimer. For questions about these terms, contact supportwebmaster899@gmail.com.",
      ],
      links: [
        { label: "Read the Disclaimer", href: "/disclaimer" },
        {
          label: "Email supportwebmaster899@gmail.com",
          href: "mailto:supportwebmaster899@gmail.com",
        },
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "Read dog-naming mistakes to avoid", href: "/blog/dog-naming-mistakes-to-avoid" },
    { label: "Read the Privacy Policy", href: "/privacy-policy" },
  ],
};

const writeForUsPage: TrustPageDefinition = {
  slug: "write-for-us",
  heading: "Write For Us",
  metadataTitle: "Write for Us | DogNameGen",
  description:
    "Review DogNameGen's guest-post topics and originality guidelines, then email a short pitch to supportwebmaster899@gmail.com for consideration.",
  intro:
    "DogNameGen welcomes thoughtful pitches for original dog and pet content that gives readers practical, clear help.",
  sections: [
    {
      heading: "Topics we consider",
      paragraphs: [
        "Pitch useful articles about dog or pet naming, welcoming a puppy or adopted dog, and everyday decisions that help people care for a companion. Keep the topic focused and relevant to pet owners.",
      ],
      bullets: [
        "Practical dog- and pet-naming guidance.",
        "Helpful advice for a puppy's first days or an adopted dog's transition.",
        "Clear, responsible explanations of everyday dog and pet topics.",
      ],
    },
    {
      heading: "Quality and originality",
      paragraphs: [
        "Send original work written for readers, not copied from another site or published article. Use a clear structure, useful examples, and claims that can be checked; identify sources for factual claims that need support.",
        "Do not submit thin promotional copy, disguised advertisements, or material that makes unsupported health or safety claims. Disclose relevant affiliations or interests in your pitch.",
      ],
    },
    {
      heading: "How to pitch",
      paragraphs: [
        "Email supportwebmaster899@gmail.com with a proposed title, a short outline, and a note explaining why the piece would help DogNameGen readers. A short pitch is a useful first step; you may include a draft if you already have one.",
        "A pitch does not guarantee acceptance, publication, a response by a particular date, or a backlink. We do not promise paid-link placements or guaranteed link insertion.",
      ],
      links: [
        {
          label: "Email your pitch to supportwebmaster899@gmail.com",
          href: "mailto:supportwebmaster899@gmail.com",
        },
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "Browse published dog-naming guides", href: "/blog" },
    { label: "Read how to name a puppy", href: "/blog/how-to-name-a-puppy-a-step-by-step-guide" },
  ],
  faqs: [
    {
      question: "What topics can I pitch?",
      answer:
        "Pitch original, practical dog or pet content, including naming guidance, puppy or adoption transitions, and responsible everyday pet topics.",
    },
    {
      question: "What should a pitch include?",
      answer:
        "Email a proposed title, a short outline, and why the article would help DogNameGen readers. You may include a draft if you already have one.",
    },
    {
      question: "Does a pitch guarantee publication or a paid link?",
      answer:
        "No. A pitch does not guarantee acceptance, publication, a response date, or a backlink. DogNameGen does not promise paid-link placements or guaranteed link insertion.",
    },
  ],
};

const disclaimerPage: TrustPageDefinition = {
  slug: "disclaimer",
  heading: "Disclaimer",
  metadataTitle: "Disclaimer | DogNameGen",
  description:
    "Understand the limits of DogNameGen's naming ideas and articles, including name meanings, local rules, and decisions about your dog's response.",
  intro:
    "DogNameGen provides name ideas and general dog-naming information to support your own decision-making.",
  sections: [
    {
      heading: "Suggestions and meanings",
      paragraphs: [
        "Generator results are suggestions, not recommendations tailored to a specific dog. A label such as size, personality, or gender is a browsing aid and cannot predict a dog's behavior or preferences.",
        "Short name meanings and cultural associations may be simplified or vary between sources. Check an origin independently if accuracy is important to your choice.",
      ],
    },
    {
      heading: "Your decision and local rules",
      paragraphs: [
        "You are responsible for choosing and using a name. Check relevant local registration requirements and other rules that apply where you live, and consider your dog's response when you try the name.",
        "DogNameGen's articles are general information, not veterinary, legal, or professional training advice. For a health, behavior, or legal concern, consult an appropriately qualified local professional.",
      ],
    },
    {
      heading: "Questions",
      paragraphs: [
        "For questions about this disclaimer or the site, contact supportwebmaster899@gmail.com. The Terms of Use describe acceptable use of the site.",
      ],
      links: [
        {
          label: "Email supportwebmaster899@gmail.com",
          href: "mailto:supportwebmaster899@gmail.com",
        },
        { label: "Read the Terms of Use", href: "/terms" },
      ],
    },
  ],
  relatedLinks: [
    { label: "Try the dog name tool", href: "/" },
    { label: "Read how to choose a dog name", href: "/blog/how-to-choose-the-perfect-name-for-your-dog" },
    { label: "Read the Terms of Use", href: "/terms" },
  ],
};

export const trustPages = [
  aboutPage,
  contactPage,
  privacyPage,
  termsPage,
  writeForUsPage,
  disclaimerPage,
] as const;

export const trustPageRoutes = trustPages.map((page) => ({
  label: page.heading,
  href: `/${page.slug}`,
}));
