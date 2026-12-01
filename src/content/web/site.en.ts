// English version of site.ts. Same structure — sections pick one or the
// other by language (see index.ts). Contacts, links and images are shared
// and imported from the Russian file, so they only need editing there.

import * as ru from "./site";

export { contacts, demoFormUrl, whatsappWith } from "./site";
export type { PricingTier } from "./site";

export const demoRequest: typeof ru.demoRequest = {
  heroLabel: "Get a free demo website",
  writeLabel: "Message us!",
  message: "Hello! I'd like to order a free demo website for my business.",
};

export const operator: typeof ru.operator = {
  ...ru.operator,
  disclaimer:
    "All materials and prices on this website are for reference only and do not constitute a public offer.",
  name: "Artem Mikhailovich Andreev",
  inn: "Taxpayer ID (INN) 143104768200",
  phoneDisplay: "+7 996 914-75-16",
};

export const privacy: typeof ru.privacy = {
  ...ru.privacy,
  // Документы юридические и существуют только на русском — честно
  // предупреждаем об этом прямо в подписи ссылки.
  policyLinkText: "Personal Data Processing Policy (in Russian)",
  policyTitle: "Personal Data Processing Policy (in Russian)",
  consentTitle: "Consent to Personal Data Processing (in Russian)",
  docsYear: "2026 edition",
  consentBefore: "I give my ",
  consentLinkText: "consent",
  consentAfter: " to the processing of my personal data in accordance with the ",
};

export const nav: typeof ru.nav = {
  brand: "PARRALAX ART",
  contactsLabel: "Contacts",
};

export const scenes: typeof ru.scenes = {
  laptopAlt: "A laptop showing your future website",
  planetsAlt: "Planets and the Milky Way",
  phoneAlt: "A phone showing a website",
  fieldAlt: "A person in a field looking at the stars",
};

export const hero: typeof ru.hero = {
  eyebrow: "PARRALAX ART",
  title: "Create a unique website",
  titleLine2: "that brings your idea to",
  accent: "life",
  subline: "And I do it fast.",
  sublineStrong: "All you need is an idea.",
  scrollHint: "Scroll down",
};

export const about: typeof ru.about = {
  ...ru.about,
  eyebrow: "About me",
  title: "Your business is unique.",
  titleAccent: "Your website is one of a kind.",
  name: "Artem",
  bodyLines: [
    "My name is Artem. I spent 8 years working in design and advertising, and along the way I learned that what sells best is not a product but an idea.",
    "I'll help you build more than a website from a template — a truly living, interactive presence for your business online.",
  ],
  pullQuoteBefore: "Your ",
  pullQuoteAccent: "idea",
  pullQuoteAfter: " comes first",
  closingLine1: "I don't assemble websites from blocks.",
  closingLine2: "I create",
  closingAccent: "AN IMPRESSION OF YOUR COMPANY.",
  portrait: { ...ru.about.portrait, alt: "Artem Andreev" },
};

export const pain: typeof ru.pain = {
  ...ru.pain,
  title: "Get an effective product",
  titleAccent: "that works for you 24/7",
  questions: [
    "Do you need a website for your business?",
    "Not sure where to start?",
    "Don't want a template that gets lost among competitors?",
    "No time for long negotiations and lengthy technical specs?",
  ],
  closing: "Message us! Your business deserves more!",
  sceneImage: { ...ru.pain.sceneImage, alt: "A person in a field looking at the stars" },
};

export const portfolio: typeof ru.portfolio = {
  eyebrow: "Portfolio",
  title: "Don't take my word for it —",
  titleAccentA: "see it",
  titleAccentB: "touch it",
  items: [
    {
      ...ru.portfolio.items[0],
      name: "Advertising calculator",
      description: "Real-time cost calculation for outdoor advertising.",
    },
    {
      ...ru.portfolio.items[1],
      name: "PARRALAX ART",
      description: "A personal portfolio website for a graphic designer.",
    },
  ],
};

export const process: typeof ru.process = {
  eyebrow: "How we work",
  title: "The plan is as simple as it gets",
  subtitle: "Here's a simple example",
  steps: [
    { ...ru.process.steps[0], label: "Business", prompt: "Tell us what you do." },
    { ...ru.process.steps[1], label: "Idea", prompt: "How should it feel?" },
    {
      ...ru.process.steps[2],
      label: "Website",
      prompt: "How do we turn it into a visual experience?",
    },
  ],
  genericSite: {
    ...ru.process.genericSite,
    alt: "An ordinary website",
    captionBefore: "We could have made ",
    captionAccent: "an ordinary website, one of a thousand",
    captionAfter: "",
  },
  finalSite: {
    ...ru.process.finalSite,
    alt: "The final Coma website",
    captionBefore: "but we put ",
    captionAccent: "the main idea",
    captionAfter: " right on the screen",
  },
};

export const objections: typeof ru.objections = {
  title: "Still in doubt?",
  subtitle: "Tell us about your business and get a free demo website!",
  ctaLabel: "Just tell us about yourself",
  demoIncludes: [
    "Analysis of your business",
    "Website concept",
    "First screen",
    "Visual style",
    "Mobile adaptation",
  ],
  proof: "You get a full working demo prototype, not just a picture.",
  disclaimerTitle: "What a demo website is",
  disclaimer: [
    "A demo website is a showcase of what's possible — not a commercial product and not a complete website.",
    "It isn't published online, isn't connected to a domain or hosting, and isn't meant for working with customers.",
    "Its purpose is to show how your future website could look and feel before you decide to order it.",
  ],
};

/** Тарифы: названия и тексты свои, цвета и кадры — из русской версии */
const tier = (id: ru.PricingTier["id"]) =>
  ru.pricing.tiers.find((t) => t.id === id)!;

export const pricing: typeof ru.pricing = {
  eyebrow: "Plans",
  title: "Choose your flight plan",
  discussLabel: (name) => `Discuss “${name}”`,
  whatsappMessage: (name, price) =>
    `Hello! I'm interested in the “${name}” plan (${price}).`,
  tiers: [
    {
      ...tier("impulse"),
      name: "IMPULSE",
      price: "from 5,000 RUB",
      tagline: "Your business's first serious step online.",
      features: [
        "ready-made structure",
        "tailored to your business",
        "your texts and images",
        "mobile version",
        "basic visual setup",
        "contact form",
        "domain connection",
        "publishing",
        "1–2 rounds of minor revisions",
        "warranty",
      ],
      timeline: "The fastest start",
    },
    {
      ...tier("start"),
      name: "START",
      price: "from 30,000 RUB",
      tagline:
        "For businesses that need a modern website without complex interactivity.",
      features: [
        "custom concept",
        "unique design",
        "landing page, up to 7–8 content blocks",
        "responsive version for smartphones",
        "contact forms",
        "basic animations",
        "modern typography and visual system",
        "domain connection",
        "publishing the finished website",
        "3 rounds of revisions",
        "30-day warranty",
      ],
      timeline: "From 5 business days",
      result:
        "A complete one-page website that looks custom-made, not like a standard template.",
    },
    {
      ...tier("orbit"),
      name: "ORBIT",
      price: "from 55,000 RUB",
      tagline: "Your digital storefront with a unique character.",
      features: [
        "unique concept development",
        "a strong, unconventional first screen",
        "interactive elements",
        "advanced animation",
        "complex composition",
        "multiple pages",
        "full mobile version",
        "custom transitions and interactions",
        "5 rounds of revisions",
        "60-day warranty",
      ],
      timeline: "From 10 business days",
    },
    {
      ...tier("cosmos"),
      name: "COSMOS",
      price: "from 95,000 RUB",
      tagline:
        "For those who want a complete digital experience. Ideal for online businesses.",
      features: [
        "website concept from scratch",
        "unique visual system",
        "unconventional interface architecture",
        "complex interactive scenarios",
        "advanced scroll animation",
        "3D elements and visual objects",
        "parallax and spatial effects",
        "cinematic transitions",
        "interactive scenes",
        "in-depth UX design",
        "custom mobile version",
        "technical implementation of all interactive elements",
        "up to 7 rounds of revisions",
        "100-day warranty",
      ],
      timeline: "Ideal for online businesses",
    },
  ],
};

export const faq: typeof ru.faq = {
  title: "Frequently asked questions",
  items: [
    {
      q: "How does payment work?",
      a: "40% before work begins, 60% after the website is approved and before it goes live.",
    },
    {
      q: "How is the work formalized?",
      a: "We sign a contract. I work as a self-employed professional.",
    },
    {
      q: "What is a round of revisions?",
      a: "One consolidated list of up to 10 minor changes. For example: text, photos, colors, fonts, small layout adjustments.",
    },
    {
      q: "Can I send revisions one at a time?",
      a: "You can, but it's better to collect them into one list. That way the work doesn't drag on through endless messages.",
    },
    {
      q: "What if I want to completely redo the website?",
      a: "A complete change of the approved concept or structure is a new task. Its cost is discussed separately.",
    },
    {
      q: "Who pays for the domain and hosting?",
      a: "The client. I connect and configure them, then hand over instructions for payment and renewal.",
    },
    {
      q: "What if something happens to the hosting?",
      a: "I'll help you sort it out and, if needed, move the website to another hosting provider.",
    },
    {
      q: "What does the warranty cover?",
      a: "Fixing errors directly related to my work on the website.",
    },
    {
      q: "Does the warranty cover hosting and the domain?",
      a: "No. These are third-party services, but I'll help solve any problem that comes up.",
    },
  ],
};

export const contactsSection: typeof ru.contactsSection = {
  title: "Get in touch",
  subtitle: "Tell me about your idea — we'll discuss it in our first conversation.",
};
