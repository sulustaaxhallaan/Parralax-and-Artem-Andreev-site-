import type { Metadata } from "next";

import { alternatesFor } from "@/lib/i18n";
import PricesPage from "../../../design/prices/PricesPage";

export const metadata: Metadata = {
    alternates: alternatesFor("/design/prices", "en"),
    title: "Design price list — Artem Andreev",
    description:
        "Prices for graphic designer Artem Andreev's services: print, branding, outdoor advertising, digital, web design and event design. Timelines, included revisions and rush terms.",
    openGraph: {
        title: "Design price list — Artem Andreev",
        description:
            "Services, prices, timelines and revisions — from one-off layouts to a complete brand visual system.",
        type: "website",
        locale: "en_US",
    },
};

export default function Page() {
    return <PricesPage lang="en" />;
}
