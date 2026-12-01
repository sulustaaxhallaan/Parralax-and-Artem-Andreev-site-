import type { Metadata } from "next";

import { alternatesFor } from "@/lib/i18n";
import { HtmlLang } from "@/lib/lang-context";

/* Английская версия: те же страницы, что и русская, с приставкой /en.
   Метаданные здесь — для развилки /en; у каждого сайта свои, ниже. */

export const metadata: Metadata = {
    title: "Artem Andreev — graphic design and websites",
    description:
        "Two directions: graphic design — branding, outdoor advertising and print; Parralax Art — websites with scroll animations.",
    alternates: alternatesFor("/", "en"),
    openGraph: {
        title: "Artem Andreev — graphic design and websites",
        description: "Graphic design and web development. Choose a direction.",
        type: "website",
        locale: "en_US",
    },
};

export default function EnLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <HtmlLang lang="en" />
            {children}
        </>
    );
}
