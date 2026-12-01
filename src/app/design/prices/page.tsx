import type { Metadata } from "next";

import { alternatesFor } from "@/lib/i18n";
import PricesPage from "./PricesPage";

export const metadata: Metadata = {
    alternates: alternatesFor("/design/prices", "ru"),
    title: "Прайс на дизайн — Артём Андреев",
    description:
        "Цены на услуги графического дизайнера Артёма Андреева: полиграфия, AI-видео с калькулятором ролика, брендинг, наружная реклама, digital, веб-дизайн и оформление мероприятий. Сроки, включённые правки и условия срочности.",
    openGraph: {
        title: "Прайс на дизайн — Артём Андреев",
        description:
            "Услуги, цены, сроки и правки — от разовых макетов до полной визуальной системы бренда.",
        type: "website",
        locale: "ru_RU",
    },
};

export default function Page() {
    return <PricesPage lang="ru" />;
}
