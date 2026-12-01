import type { Metadata } from "next";

import { alternatesFor } from "@/lib/i18n";

/* Английская версия портфолио: та же обёртка .site-design, что и у русской */

export const metadata: Metadata = {
    alternates: alternatesFor("/design", "en"),
    title: "Artem Andreev — graphic designer",
    description:
        "Portfolio of graphic designer Artem Andreev: branding, outdoor advertising, print and design codes. I create visual environments that thousands of people see every day.",
    openGraph: {
        title: "Artem Andreev — graphic designer",
        description:
            "Branding, outdoor advertising, print and design codes. A designer's path year by year — from 2018 to today.",
        type: "website",
        locale: "en_US",
    },
};

export default function DesignLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return <div className="site-design">{children}</div>;
}
