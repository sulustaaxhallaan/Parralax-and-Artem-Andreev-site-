import type { Metadata, Viewport } from "next";

import { alternatesFor } from "@/lib/i18n";

/* Английская версия Parralax: та же обёртка .site-web, что и у русской */

export const metadata: Metadata = {
    alternates: alternatesFor("/web", "en"),
    title: "PARRALAX ART — websites people remember",
    description:
        "Create a unique website that brings your idea to life. Custom design, scroll animations and a working prototype instead of a picture — from 30,000 RUB.",
    openGraph: {
        title: "PARRALAX ART — websites people remember",
        description:
            "Not a template, but a living, interactive online presence for your business.",
        type: "website",
        locale: "en_US",
    },
};

export const viewport: Viewport = {
    themeColor: "#03050c",
};

export default function WebLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return <div className="site-web">{children}</div>;
}
