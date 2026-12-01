import type { Lang } from "@/lib/i18n";

import * as ru from "./site";
import * as en from "./site.en";
import * as pricesRu from "./prices";
import * as pricesEn from "./prices.en";

export type DesignContent = typeof ru;
export type { CaseItem, CaseShot, CaseYear } from "./site";

/* Проверка на этапе сборки: в английской версии есть всё, что в русской */
const EN: DesignContent = en;

/** Тексты портфолио на нужном языке */
export function designContent(lang: Lang): DesignContent {
    return lang === "en" ? EN : ru;
}

/* ---------------- Прайс ---------------- */

export type PricesContent = typeof pricesRu;
export type { PriceService } from "./prices";

const PRICES_EN: PricesContent = pricesEn;

/** Тексты прайса на нужном языке */
export function pricesContent(lang: Lang): PricesContent {
    return lang === "en" ? PRICES_EN : pricesRu;
}
