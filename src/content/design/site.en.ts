/* ==================================================================
   АНГЛИЙСКАЯ ВЕРСИЯ ПОРТФОЛИО. Та же структура, что в site.ts.

   Картинки, ссылки и контакты берутся из русского файла — их правят
   только там. Здесь лежат одни тексты.
================================================================== */

import { localePath } from "@/lib/i18n";

import * as ru from "./site";
import type { CaseYear } from "./site";

export type { CaseItem, CaseShot, CaseYear } from "./site";

export const hero: typeof ru.hero = {
    name: "Artem Andreev",
    role: "Graphic designer",
    handle: "parralax_art",
    tagline: "I create visual environments that thousands of people see every day",
    scrollHint: "Scroll down",
};

export const about: typeof ru.about = {
    eyebrow: "About me",
    title: "About me",
    paragraphs: [
        "I'm a graphic designer focused on a visible end result. I work where creativity meets technical precision: from the idea and visual concept to preparing artwork for production and bringing it to life in physical space.",
        "I have experience working at advertising production companies, with extensive knowledge of graphic design, print, architecture, manufacturing and typography.",
    ],
    approachTitle: "My approach",
    approach: [
        "Quality and precision at every stage",
        "Creative solutions driven by the task, not by trends",
        "Taking into account the client's needs, production and the environment of use",
        "Working within clear deadlines",
    ],
    mockups: ru.about.mockups.map((m) => ({
        ...m,
        alt:
            {
                poster: "Poster for the Lumen photo studio, “Photo shoots in Yakutsk”",
                certificate: "Personalized certificate for a cosmetic teeth whitening course",
                cards: "Travels By Soul business cards — front and back",
                laptop: "A laptop with the Panorama agency website and a phone with the Lumen profile",
            }[m.id] ?? m.alt,
    })),
};

export const skills: typeof ru.skills = {
    eyebrow: "What I do",
    title: "Expertise",
    lead: "From idea and concept to a finished object in the urban environment.",
    groups: [
        {
            title: "Branding and visual identity",
            items: [
                "Logos and brand marks",
                "Corporate identity",
                "Color systems",
                "Guidelines and brand systems",
                "Brand collateral",
            ],
        },
        {
            title: "Outdoor advertising and urban environment",
            items: [
                "Signs and light boxes",
                "Facade advertising",
                "Wayfinding and spatial design",
                "Information structures",
                "Vehicle branding",
                "Steles, stands and urban objects",
            ],
        },
        {
            title: "Print and production",
            items: [
                "Catalogs, booklets and menus",
                "Posters and promotional materials",
                "Packaging",
                "Prepress",
                "Technical file preparation",
                "Production-ready projects",
            ],
        },
        {
            title: "Digital design and content",
            items: [
                "Digital advertising",
                "Social media",
                "Presentations",
                "Web design",
                "UI and interactive interfaces",
                "Motion and animation",
                "Video content",
            ],
        },
        {
            title: "3D and visualization",
            items: [
                "3D modeling",
                "Object visualization",
                "Product visualization",
                "Spatial concepts",
                "Presentation renders",
            ],
        },
        {
            title: "AI and generative design",
            items: [
                "Image generation",
                "Video generation",
                "AI concepting",
                "Advertising content",
                "Visual experiments",
                "AI-assisted production",
                "Refining AI-generated materials",
            ],
        },
    ],
    stack: ru.skills.stack,
};

export const journey: typeof ru.journey = {
    eyebrow: "My path",
    title: "My path",
    lead: "Before I found myself in design, I worked at these companies",
    steps: [
        {
            date: "January 2020",
            company: "N. G. Solomonov House of Scientific Collaboration, NEFU",
            position: "Administrator",
            points: [
                "Working with clients, scheduling and tracking classes",
                "Reporting, helping run classes and events, managing the company's social media",
                "Creating print materials and documents: certificates, letters of thanks, diplomas",
            ],
        },
        {
            date: "August 2021",
            company: "Sakhapechat",
            position: "Chief editor, Uluus Media",
            points: [
                "Managing social media for the online outlet Uluus Media",
                "Creating layouts",
                "Text layout",
                "Working with media personalities",
            ],
        },
        {
            date: "February 2022",
            company: "MyTona",
            position: "Market research specialist, Competitive Research",
            points: [
                "Researching competitors' products",
                "Preparing reports",
            ],
        },
    ],
};

/* Тексты кейсов по годам. Работы (картинки) подставляются из русской
   версии по порядку: первая строка items — первый кейс года и т. д.
   Если в site.ts добавить кейс, а сюда не добавить перевод, он покажется
   с русским текстом — сайт не сломается. */
const casesText: Record<
    string,
    { caption: string; note?: string; items: [title: string, description: string][] }
> = {
    "2018": {
        caption: "First posters",
        note: "Before it became my profession — posters and previews for quizzes and city parties.",
        items: [
            [
                "Event posters",
                "Star Wars Quiz, Video Game Quiz, “Back to the Past”, #Valentine’s Dating — a poster series for loft bars.",
            ],
        ],
    },
    "2019": {
        caption: "Student work",
        note: "Print and information materials for the House of Scientific Collaboration.",
        items: [
            [
                "Print for the NEFU House of Scientific Collaboration",
                "Certificates, diplomas and information stands for educational programs.",
            ],
        ],
    },
    "2020": {
        caption: "Digital art",
        note: "The year I studied light, composition and photo manipulation.",
        items: [
            [
                "Personal artwork",
                "Digital painting and photo manipulation: northern lights, night scenes, characters.",
            ],
            [
                "Video thumbnails",
                "Video covers: compositing, retouching, lighting effects.",
            ],
        ],
    },
    "2021": {
        caption: "Social media layouts",
        items: [
            [
                "“Science 0+” workshops",
                "A series of workshop announcements for the NEFU House of Scientific Collaboration and product cards for online stores.",
            ],
        ],
    },
    "2022": {
        caption: "Commercial creatives",
        items: [
            [
                "RE:AUTO and product cards",
                "Ad layouts for car audio, electronics and auto products.",
            ],
        ],
    },
    "2023": {
        caption: "My first branding project",
        note: "The Lumen photo studio — from the mark to brand collateral. Then came work with advertising production companies.",
        items: [
            [
                "Lumen — logo",
                "The photo studio mark: a suitcase-camera and an aperture lens in a single line.",
            ],
            [
                "Lumen — identity",
                "Color palette, brand collateral, posters and mockups.",
            ],
            [
                "Lumen — social media",
                "Post grid, ad creatives, profile design.",
            ],
            [
                "Print and certificates",
                "Menus, gift certificates and letters of thanks for advertising production clients.",
            ],
            [
                "Plaques and opening hours",
                "“Land Lawyer”, “Doctor-Office”, SUNNY, IZAKAYA, BODY SILK, ROLLS RICE.",
            ],
            [
                "Outdoor advertising",
                "Signs, light boxes and channel letters: “Polyarny”, “Ardagyn”, “Panorama”.",
            ],
            [
                "Lobby Gaming Club",
                "Logo and identity for a computer club: price lists, opening hours, interior design.",
            ],
            [
                "KIT — fish and seafood",
                "Store logo: a wordmark and a rounded descriptor with a fish above the waves between them.",
            ],
        ],
    },
    "2024": {
        caption: "Spaces and brands",
        items: [
            [
                "Facade lighting for “Japanese House”",
                "Lighting design for the complex's facade and its tenants' entrances.",
            ],
            [
                "Chaikhana 14",
                "Identity for an Eastern cuisine café: silhouette mark, signage, customer information board.",
            ],
            [
                "Lyubimoi",
                "Branding for an online clothing and accessories store: mark, palette, packaging, advertising.",
            ],
            [
                "PRO NAIL",
                "Branding for a studio of beautiful and healthy nails: palette, banner, print.",
            ],
            ["“Topaz” and PS ROOM", "A hair salon logo and signage design."],
        ],
    },
    "2025": {
        caption: "“Sakha Classroom” design code",
        note: "A unified design code for native language and literature classrooms in the Yakutsk city district.",
        items: [
            [
                "Mark and print materials",
                "Logo, ornamental emblem, a literary map of Yakutsk, stands and books.",
            ],
            [
                "Classroom design system",
                "Interiors, a color system based on natural materials, font pairings and pictograms.",
            ],
        ],
    },
    "2026": {
        caption: "New brands",
        items: [
            ["“Igry Igrushki” and “Dari”", "Logos for stores"],
            [
                "Project posters",
                "Designs for school projects: “Young Fighter”, “Bayanai Day”, “Kyys Nyurgun”.",
            ],
            [
                "Print and posters",
                "“Kiwi Delivery”, “Seedlings”, sports kits, a Yakut calendar of months.",
            ],
        ],
    },
};

export const cases: typeof ru.cases = {
    eyebrow: "Cases",
    title: "My path in design",
    lead: "My path into design began gradually — year by year",
    years: ru.cases.years.map((group): CaseYear => {
        const t = casesText[group.year];
        if (!t) return group;
        return {
            ...group,
            caption: t.caption,
            note: group.note ? (t.note ?? group.note) : undefined,
            items: group.items.map((item, i) =>
                t.items[i]
                    ? { ...item, title: t.items[i][0], description: t.items[i][1] }
                    : item,
            ),
        };
    }),
};

export const results: typeof ru.results = {
    title: "My results",
    items: [
        { prefix: "Over", value: "1000", label: "satisfied clients" },
        { prefix: "Over", value: "100", label: "projects built in the city" },
        { prefix: "Supported over", value: "50", label: "events" },
        { prefix: "Unique design created for", value: "12", label: "brands" },
    ],
};

export const process: typeof ru.process = {
    eyebrow: "How I work",
    title: "Work plan",
    promise: "Full support from concept to completion",
    steps: [
        {
            title: "First contact",
            text: "We discuss the task, project format, timeline and expectations. We figure out whether I'm the right fit and how I can be most useful.",
        },
        {
            title: "Briefing and analysis",
            text: "I clarify the project goals, audience, technical requirements and production constraints. I analyze the context and the client's objectives.",
        },
        {
            title: "Concept development",
            text: "I propose a visual direction and ideas based on the task and brief. We agree on the overall direction of the project.",
        },
        {
            title: "Design and detailing",
            text: "I develop the design with attention to composition, legibility, details and future production.",
        },
        {
            title: "Approval and revisions",
            text: "I make revisions within the agreed scope and take the project through to final approval.",
        },
        {
            title: "Production prep",
            text: "I adapt the artwork to the technical requirements of print, installation or digital use.",
        },
        {
            title: "Project delivery",
            text: "I hand over the final files in the required formats and support the project when needed.",
        },
    ],
};

const PRICES_HREF = localePath("en", ru.pricesLink.href);

export const pricesLink: typeof ru.pricesLink = {
    label: "See prices",
    href: PRICES_HREF,
};

const contactLabels: Record<string, string> = {
    phone: "Phone",
    email: "Email",
    mail: "Email",
    prices: "See prices",
};

export const contacts: typeof ru.contacts = {
    eyebrow: "Contacts",
    title: "Get in touch",
    lead: "Tell me about your task — I'll reply and suggest a solution.",
    items: ru.contacts.items.map((item) => ({
        ...item,
        label: contactLabels[item.id] ?? item.label,
    })),
    quick: ru.contacts.quick.map((item) => ({
        ...item,
        label:
            item.id === "phone" ? "Call" : (contactLabels[item.id] ?? item.label),
        href: item.id === "prices" ? PRICES_HREF : item.href,
    })),
    socials: ru.contacts.socials.map((item) => ({
        ...item,
        label: contactLabels[item.id] ?? item.label,
    })),
};

export const footer: typeof ru.footer = {
    note: `© ${new Date().getFullYear()} Artem Andreev · parralax_art`,
};

export const ui: typeof ru.ui = {
    sections: {
        hero: "Home",
        about: "About me",
        skills: "Expertise",
        journey: "My path",
        cases: "Cases",
        results: "Results",
        process: "Work plan",
        contacts: "Contacts",
    },
    sectionNavLabel: "Sections",
    quickContactsLabel: "Quick contact",
    modelLabel: "3D model: drag to rotate",
    casesHintMouse:
        "Drag the strip with your mouse or scroll the wheel over it. Click a work to open it full size",
    casesHintTouch: "Swipe the strip sideways. Tap a work to enlarge it",
    swipeHint: "Swipe sideways",
    openFull: (title) => `${title} — open full size`,
    lightbox: {
        label: (title) => `${title} — viewing works`,
        close: "Close",
        work: (n) => `Work ${n}`,
        prev: "Previous work",
        next: "Next work",
    },
};
