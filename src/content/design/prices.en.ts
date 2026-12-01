/* ==================================================================
   АНГЛИЙСКИЙ ПРАЙС. Та же структура, что в prices.ts.

   Цены — в рублях, как и в русской версии. Меняешь сумму в prices.ts —
   поменяй и здесь: цены в тексте, а не числом, и сами не подтянутся.

   kind оставлен по-русски: это не текст, а тип цены, по нему страница
   выбирает подпись (см. pricesUi).
================================================================== */

import type * as ru from "./prices";
import type { PriceCategory } from "./prices";

export type { PriceCategory, PriceKind, PriceService } from "./prices";

/* Оговорки, которые повторяются у многих услуг «с нуля» */
const LOGO_EXTRA =
    "Logo and corporate identity development is billed separately — see “Branding”.";
const LOGO_WELCOME =
    "The client's existing logo, colors and fonts are welcome. Without a logo, a working mark can be made for this layout only: no concepts, no source package and no use of the mark on other media.";
const FROM_SCRATCH = [LOGO_EXTRA, LOGO_WELCOME];

export const priceCategories: PriceCategory[] = [
    {
        name: "One-off tasks",
        slug: "one-off",
        services: [
            {
                title: "Image generation",
                price: "500 RUB for 4 options",
                kind: "Фиксированная",
                description: "Image generation with an advanced neural network based on your request. Low resolution, suitable for digital content.",
                deadline: "1 day",
                revisions: "4 options to choose from",
            },
            {
                title: "Video generation with editing",
                price: "from 1,000 RUB per minute of video",
                kind: "От",
                description: "AI video generation and editing of the finished clip. The full cost depends on scene complexity, number of shots and options.",
                deadline: "3–7 days",
                revisions: "1 round of editing revisions",
            },
            {
                title: "Photo quality enhancement",
                price: "500 RUB",
                kind: "Фиксированная",
                description: "Preparing raster images for large-format printing.",
                deadline: "1 day",
                revisions: "no revisions / by agreement",
            },
            {
                title: "Resizing a layout",
                price: "1,000 RUB",
                kind: "Фиксированная",
                description: "Adapting a finished layout to the required medium, plus prepress.",
                deadline: "1 day",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Replacing text or photos in a finished layout",
                price: "from 500 RUB",
                kind: "От",
                description: "Editing a finished layout: text, images, graphics and print preparation. The price is confirmed after receiving the brief.",
                deadline: "1–3 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Print preparation",
                price: "from 500 RUB",
                kind: "От",
                description: "Checking colors and margins, preparing for printing, laser or plotter cutting, and grommeting.",
                deadline: "1 day",
                revisions: "1 round of revisions",
            },
        ],
    },
    {
        name: "Print",
        slug: "print",
        services: [
            {
                title: "Business card from a brief",
                price: "from 800 RUB",
                kind: "От",
                description: "A business card layout using the client's logo, palette and fonts.",
                deadline: "1–2 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Business card from scratch",
                price: "from 2,000 RUB",
                kind: "От",
                description: "A business card layout with a custom visual solution.",
                deadline: "2–3 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Flyer from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "A flyer layout using the client's materials and visual system.",
                deadline: "1–2 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Flyer from scratch",
                price: "from 3,000 RUB",
                kind: "От",
                description: "Designing a flyer and its visual style from scratch.",
                deadline: "2–4 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Booklet from a brief",
                price: "from 1,500 RUB",
                kind: "От",
                description: "A booklet layout of up to 4 pages using the client's materials.",
                deadline: "2–3 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Booklet from scratch",
                price: "from 4,000 RUB",
                kind: "От",
                description: "Designing a booklet of up to 4 pages and its visual style from scratch.",
                deadline: "3–5 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Menu from a brief",
                price: "from 1,500 RUB",
                kind: "От",
                description: "Menu layout based on your structure and materials: logo, palette, fonts and dish descriptions from the client. A dish without a photo — 50 RUB, with a photo — 100 RUB.",
                deadline: "2–3 days",
                revisions: "2 rounds of revisions",
                details: [
                    "You can send your own photo or have one generated — it doesn't affect the price per item.",
                ],
            },
            {
                title: "Menu from scratch",
                price: "from 3,000 RUB",
                kind: "От",
                description: "Designing a menu layout and its visual style from scratch: structure, dish hierarchy and presentation. A dish without a photo — 50 RUB, with a photo — 100 RUB.",
                deadline: "3–5 days",
                revisions: "3 rounds of revisions",
                details: [
                    "You can send your own photo or have one generated — it doesn't affect the price per item.",
                    ...FROM_SCRATCH,
                ],
            },
            {
                title: "Catalog or multi-page material",
                price: "from 300 RUB/page",
                kind: "От",
                description: "Layout of text, images, illustrations and graphic elements. Source materials are provided by the client.",
                deadline: "5–14 days",
                revisions: "1 global round + up to 2 revisions per page",
            },
        ],
    },
    {
        name: "Outdoor advertising",
        slug: "outdoor",
        services: [
            {
                title: "Banner from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "A layout for a banner and large-format printing using the client's materials.",
                deadline: "1–3 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Banner from scratch",
                price: "from 3,000 RUB",
                kind: "От",
                description: "Developing a visual solution and layout for large-format printing.",
                deadline: "3–5 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Sign from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "Production artwork and visualization of an illuminated or non-illuminated sign. The client provides the logo, palette and fonts; third-party materials are agreed separately.",
                deadline: "1–3 days",
                revisions: "3 rounds of revisions",
            },
            {
                title: "Sign from scratch",
                price: "from 2,000 RUB",
                kind: "От",
                description: "Developing the visual solution, production artwork and visualization of a sign from scratch.",
                deadline: "3–5 days",
                revisions: "3 rounds of revisions",
                details: [
                    "The client's existing logo, colors and fonts are welcome. Without them, the visual design is developed for this medium.",
                    "Without a logo, a working mark can be made for the sign layout only — no concepts, no source package and no right to use the mark on other media. Logo and corporate identity development is billed separately.",
                ],
            },
            {
                title: "Opening hours sign from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "Production artwork and visualization of an opening hours sign. The client provides the logo, palette and fonts; third-party materials are agreed separately.",
                deadline: "1–3 days",
                revisions: "3 rounds of revisions",
            },
            {
                title: "Opening hours sign from scratch",
                price: "from 2,000 RUB",
                kind: "От",
                description: "Developing the visual solution, production artwork and visualization of an opening hours sign from scratch.",
                deadline: "3–5 days",
                revisions: "3 rounds of revisions",
                details: [
                    "The client's existing logo, colors and fonts are welcome. Without them, the visual design is developed for this medium.",
                    "Without a logo, a working mark can be made for the opening hours layout only — no concepts, no source package and no right to use the mark on other media. Logo and corporate identity development is billed separately.",
                ],
            },
            {
                title: "Entrance design",
                price: "from 5,000 RUB",
                kind: "От",
                description: "Complete design of an entrance on a facade or indoors: sign, opening hours, directional signs and POS materials.",
                deadline: "5–10 days",
                revisions: "3 rounds of revisions",
            },
            {
                title: "Wayfinding",
                price: "from 1,000 RUB",
                kind: "От",
                description: "Design of wayfinding elements: directional arrows, signs, footprint stickers and other markings.",
                deadline: "2–5 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Complete venue design",
                price: "Custom",
                kind: "Индивидуально",
                description: "Unified design of a venue: facade, entrance, shop windows, wayfinding, opening hours and POS materials.",
                deadline: "from 7 days",
                revisions: "by agreement",
                details: [
                    "The set and number of media are determined after visiting the venue or receiving the brief.",
                    "Each layout is priced by the corresponding item in the price list; the package is recalculated as a whole.",
                    "Production and installation are not included in the design cost.",
                    "If there's no corporate identity, a working mark is used inside the layouts only. Logo development is billed separately.",
                ],
            },
        ],
    },
    {
        name: "Branding",
        slug: "branding",
        note: "Nothing here is assembled from templates. It starts with an analysis of the company, its market and target audience: what the brand promises and what it should be associated with. The graphics grow out of these meanings and associations — the mark, color and typeface are chosen by hand for the specific task. That's why the number of revisions isn't set by the price list: it's discussed together with the details of the order.",
        services: [
            {
                title: "Logo",
                price: "from 15,000 RUB",
                kind: "От",
                description: "A professional logo: 2 concepts, the final version and source files for any media.",
                deadline: "5–10 days",
                revisions: "2 concepts + 2 rounds of revisions",
                details: [
                    "Brief and definition of the visual direction",
                    "2 concepts to choose from and 2 rounds of revisions to the chosen one",
                    "PNG, JPG, SVG and PDF files for screen and production",
                    "Not included: color system, fonts, collateral and brand book. An additional concept is billed separately.",
                ],
            },
            {
                title: "Corporate identity",
                price: "from 40,000 RUB",
                kind: "От",
                description: "Logo, color palette, fonts and basic guidelines for using the identity.",
                deadline: "10–14 days",
                details: [
                    "Logo — 2 concepts",
                    "Primary and secondary color palette",
                    "Brand fonts and the brand's visual character",
                    "Guidelines for combining colors and fonts, main logo files",
                    "Not included: logo book, brand book and collateral layouts. Business cards, letterheads and social media are priced separately.",
                ],
            },
            {
                title: "Logo book, mini brand book",
                price: "from 55,000 RUB",
                kind: "От",
                description: "Corporate identity and a document with rules for using it. If the logo and basic system already exist — the document alone from 25,000 RUB.",
                deadline: "12–18 days",
                details: [
                    "Corporate identity and logo versions",
                    "Color palette and brand fonts",
                    "Clear space, minimum size and placement on light and dark backgrounds",
                    "Correct and incorrect use, combining elements",
                    "A finished document for designers, marketers and production",
                ],
            },
            {
                title: "Full brand book",
                price: "from 90,000 RUB",
                kind: "От",
                description: "A complete visual system with an agreed set of collateral and guidelines for production.",
                deadline: "20–30 days",
                details: [
                    "Brand foundation: character, principles and positioning",
                    "Logo and versions, clear space and usage errors",
                    "Color system RGB / CMYK / HEX",
                    "Typography, hierarchy, brand graphics and patterns",
                    "Collateral for the business's needs — the set is agreed",
                    "Guidelines for printing, cutting, outdoor advertising and materials",
                    "The price depends on the number of media and the scope. Not included: photography, copywriting, website development and manufacturing.",
                ],
            },
            {
                title: "Rebranding",
                price: "from 45,000 RUB",
                kind: "От",
                description: "Analysis and refresh of an existing identity: logo, identity, colors, fonts and brand graphics.",
                deadline: "14–21 days",
                details: [
                    "Review of the current identity and areas for growth",
                    "Refreshing the logo and identity",
                    "Color system, typography and brand graphics",
                    "Logo book, brand book and collateral are priced separately. For a full brand book, use the price of that service as a guide.",
                ],
            },
        ],
    },
    {
        name: "Social media and digital",
        slug: "digital",
        services: [
            {
                title: "Social media post",
                price: "1 pc — 1,000 RUB · 5+ — 500 RUB/pc · 10+ — 350 RUB/pc",
                kind: "Фиксированная",
                description: "A single layout or a package of posts in a consistent style.",
                deadline: "1–2 days / package 3–5 days",
                revisions: "1 round per layout",
            },
            {
                title: "Stories",
                price: "1 pc — 800 RUB · 5+ — 450 RUB/pc · 10+ — 300 RUB/pc",
                kind: "Фиксированная",
                description: "A single layout or a package of stories in a consistent style.",
                deadline: "1–2 days / package 3–5 days",
                revisions: "1 round per layout",
            },
            {
                title: "Ad banner",
                price: "from 1,000 RUB",
                kind: "От",
                description: "A static ad banner. Source files and brand materials are provided by the client. Animation is billed separately.",
                deadline: "1–3 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Product card",
                price: "from 500 RUB",
                kind: "От",
                description: "Design of a product card with an image and product information. AI-based version — 500 RUB, custom design — 1,000 RUB.",
                deadline: "1–2 days",
                revisions: "1–2 rounds of revisions",
            },
            {
                title: "Social media design",
                price: "from 5,000 RUB",
                kind: "От",
                description: "Templates in a consistent style, profile descriptions and a content plan.",
                deadline: "5–7 days",
                revisions: "2 rounds of revisions for the set",
            },
            {
                title: "Set of ad layouts",
                price: "from 3,000 RUB",
                kind: "Индивидуально",
                description: "A set of ad layouts in a consistent style. Formats, quantity and price are agreed for the task.",
                deadline: "3–7 days",
                revisions: "2 rounds of revisions",
            },
        ],
    },
    {
        name: "Web design",
        slug: "web",
        services: [
            {
                title: "Website banner from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "A layout with text, images and graphic elements from the client's materials.",
                deadline: "1–2 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Website banner from scratch",
                price: "from 3,000 RUB",
                kind: "От",
                description: "Developing a visual solution and a banner from scratch.",
                deadline: "2–4 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Website graphics",
                price: "from 3,000 RUB",
                kind: "От",
                description: "Concept, page layouts, a consistent style and animation solutions.",
                deadline: "3–7 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Single page design",
                price: "from 5,000 RUB",
                kind: "От",
                description: "A working page prototype in HTML.",
                deadline: "5–10 days",
                revisions: "2 rounds of revisions",
            },
        ],
    },
    {
        name: "Events",
        slug: "events",
        services: [
            {
                title: "Poster from a brief",
                price: "from 1,200 RUB",
                kind: "От",
                description: "Designing a poster from the client's ready materials.",
                deadline: "1–2 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Poster from scratch",
                price: "from 3,500 RUB",
                kind: "От",
                description: "Developing a visual solution and poster layout from scratch.",
                deadline: "2–4 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Invitation from a brief",
                price: "from 1,000 RUB",
                kind: "От",
                description: "An invitation layout using the client's logo, colors, fonts and texts.",
                deadline: "1–2 days",
                revisions: "2 rounds of revisions",
            },
            {
                title: "Invitation from scratch",
                price: "from 2,000 RUB",
                kind: "От",
                description: "An invitation with custom visuals. Event texts and materials are provided by the client.",
                deadline: "2–3 days",
                revisions: "3 rounds of revisions",
                details: FROM_SCRATCH,
            },
            {
                title: "Event materials kit",
                price: "from 6,000 RUB",
                kind: "Индивидуально",
                description: "A set of event layouts in a consistent style. The set is agreed for the event; a discount is possible for a package order.",
                deadline: "5–10 days",
                revisions: "2 rounds per kit",
            },
        ],
    },
    {
        name: "Design support",
        slug: "support",
        services: [
            {
                title: "Ongoing design support for your business",
                price: "from 15,000 RUB/month",
                kind: "Фиксированная",
                description: "A fixed monthly scope: hours or number of layouts are set in the contract.",
                deadline: "on the monthly schedule",
                revisions: "2 rounds per task within the package",
                details: [
                    "Work beyond the scope and urgent tasks are billed separately.",
                    "Unused scope doesn't carry over to the next month unless agreed otherwise.",
                ],
            },
        ],
    },
    {
        name: "Complex projects",
        slug: "complex",
        services: [
            {
                title: "Complex design project",
                price: "Custom",
                kind: "Индивидуально",
                description: "Design of several related materials within one project. The scope and price are determined after reviewing the brief.",
                deadline: "custom",
                revisions: "as agreed in the brief",
            },
        ],
    },
];

export const pricesPage: typeof ru.pricesPage = {
    eyebrow: "Graphic designer",
    title: "Design price list",
    lead: "Services, prices, timelines and revisions — from one-off layouts to a complete brand visual system.",
    howToRead: {
        title: "How to read the prices",
        text: "“From” — the price depends on complexity and scope. Fixed — for a standard task. Complex projects are priced after reviewing the brief.",
    },
    footnote:
        "“From a brief” means the client provides the logo, colors, fonts and texts. If it turns out during the work that there's no identity, the service is recalculated as “from scratch”. Logo and corporate identity development are separate items.",
    backToSite: "To portfolio",
};

export const priceTerms: typeof ru.priceTerms = {
    title: "Timelines and terms",
    items: [
        {
            title: "Timelines and included revisions",
            text: "Each service lists its standard timeline and the number of revisions included in the price. Packages and complex tasks follow the timelines stated in their row.",
        },
        {
            title: "Urgent: +30%, half the time",
            text: "The surcharge is 30% of the price of the specific service. For example, a business card from scratch: from 2,000 RUB → from 2,600 RUB; 2–3 days → 1–1.5 days.",
            more: {
                summary: "Urgency limits",
                text: "Same-day and overnight work — only by agreement. A 1-day timeline isn't automatically shortened to a few hours: that needs a separate arrangement. For tasks on a custom or monthly schedule, the urgent timeline is agreed separately.",
            },
        },
        {
            title: "Extra round: 20%",
            text: "Beyond the included limit — 20% of the item's price, minimum 400 RUB per round. Calculated from the service being revised, not from the total order.",
            more: {
                summary: "Calculation example",
                text: "A business card for 2,000 RUB: an extra round costs 400 RUB. A logo for 15,000 RUB: an extra round costs 3,000 RUB. Each following round is billed at the same rate. The +30% urgency surcharge is calculated from the item's price, not from the extra revision.",
            },
        },
    ],
};

export const priceFaq: typeof ru.priceFaq = {
    eyebrow: "FAQ",
    title: "Questions and answers",
    items: [
        {
            question: "How does payment work?",
            answer: [
                "40% before work begins, 60% after the layout is approved and before the source files are handed over.",
                "I don't start without prepayment. Source files (AI, PSD, PDF, SVG) are handed over after full payment.",
            ],
        },
        {
            question: "Do we need a contract?",
            answer: [
                "We can sign a contract if you wish. I work as a self-employed professional.",
                "We can also work without one: you pay an invoice or by transfer, we fix the brief in our messages and get started.",
            ],
        },
        {
            question: "What is a round of revisions?",
            answer: [
                "A round of revisions is one consolidated list of up to 5 minor changes. For example: text, a photo, a color, a font or a small shift of elements.",
                "The number of included rounds is listed for each service. Each extra round is 20% of that item's price, minimum 400 RUB.",
            ],
        },
        {
            question: "Can I send revisions one at a time?",
            answer: [
                "You can, but it's better to collect them into one list so the work doesn't drag on through long correspondence.",
                "Several messages in a row with separate revisions count as one round if they belong to the same iteration. A round is limited to 5 minor changes.",
            ],
        },
        {
            question: "What if I want to redo everything?",
            answer: [
                "A complete change of the approved concept or structure beyond the original brief is a new task. Its cost is discussed separately.",
                "Targeted changes within the agreed concept are rounds of revisions. New visuals from a blank page are a separate item.",
            ],
        },
        {
            question: "Can it be done faster?",
            answer: [
                "Yes. If you need it in half the stated time, the surcharge is 30% of the item's price.",
                "Same-day and overnight work — only by agreement. A 1-day timeline isn't automatically shortened to a few hours: that also needs to be agreed separately.",
            ],
        },
        {
            question: "If I don't have a logo, will you draw one within the price of a business card or banner?",
            answer: [
                "No. In a “from scratch” layout, a working mark can be generated for that medium only.",
                "Logo development, the mark's source files and the right to use it on other media are a separate item in the “Branding” section.",
            ],
        },
    ],
};

export const priceContact: typeof ru.priceContact = {
    eyebrow: "Contact",
    title: "Let's discuss your task",
    text: "Send a brief or describe the project in a few words. For services priced “from” and for complex tasks, the price is confirmed after reviewing the scope of work.",
};

export const pricesUi: typeof ru.pricesUi = {
    directions: "Directions",
    discuss: "Discuss a task",
    categoriesLabel: "Service categories",
    deadline: "Timeline:",
    revisions: "Included revisions:",
    details: "Scope and terms",
    footerName: "Artem Andreev · graphic designer",
    footerNote: "The final price depends on the task",
    services: (n) => (n === 1 ? "service" : "services"),
    fixedScope: "Fixed scope",
    fixedPrice: "Fixed price",
    customQuote: "Custom quote",
    fromPrefix: "from ",
    customPrice: "Custom",
};
