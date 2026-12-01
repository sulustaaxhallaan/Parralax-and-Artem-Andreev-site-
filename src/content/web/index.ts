import type { Lang } from "@/lib/i18n";

import * as ru from "./site";
import * as en from "./site.en";

export type WebContent = typeof ru;
export type { PricingTier } from "./site";

/* Проверка на этапе сборки: в английской версии есть всё, что в русской.
   Добавил поле в site.ts и забыл перевести — сборка подскажет где. */
const EN: WebContent = en;

/** Тексты лендинга Parralax на нужном языке */
export function webContent(lang: Lang): WebContent {
    return lang === "en" ? EN : ru;
}
