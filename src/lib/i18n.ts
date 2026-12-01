/* ==================================================================
   ЯЗЫКИ САЙТА.

   Русская версия живёт по старым адресам (/design, /web), английская —
   те же страницы с приставкой /en (/en/design, /en/web). Так старые
   ссылки не ломаются, а английскую можно отправить отдельной ссылкой.

   Тексты лежат рядом с русскими: site.ts → site.en.ts и т. д.
================================================================== */

export type Lang = "ru" | "en";

export const LANGS: Lang[] = ["ru", "en"];

/** Адрес страницы на нужном языке: localePath("en", "/web") → "/en/web" */
export function localePath(lang: Lang, path: string): string {
    if (lang === "ru") return path;
    return path === "/" ? "/en" : `/en${path}`;
}

/** Язык по адресу страницы */
export function langFromPath(pathname: string): Lang {
    return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ru";
}

/** Адрес без языковой приставки: "/en/web" → "/web" */
export function stripLang(pathname: string): string {
    if (pathname === "/en") return "/";
    return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

/** hreflang-ссылки для метаданных страницы: обе версии знают друг о друге */
export function alternatesFor(path: string, lang: Lang) {
    return {
        canonical: localePath(lang, path),
        languages: {
            ru: localePath("ru", path),
            en: localePath("en", path),
        },
    };
}
