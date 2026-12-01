"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";

import type { Lang } from "./i18n";

/* Язык для клиентских компонентов. Серверные получают его пропом
   lang от страницы — контекст до них не доходит. */

const LangContext = createContext<Lang>("ru");

export function LangProvider({
    lang,
    children,
}: {
    lang: Lang;
    children: ReactNode;
}) {
    return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
    return useContext(LangContext);
}

/**
 * <html lang> задан в корневом layout один на весь сайт, и знать адрес
 * страницы он не может. На английских страницах поправляем атрибут уже
 * в браузере: по нему экранные дикторы выбирают произношение, а браузер —
 * переносы и предложение перевести страницу.
 */
export function HtmlLang({ lang }: { lang: Lang }) {
    useEffect(() => {
        const prev = document.documentElement.lang;
        document.documentElement.lang = lang;
        return () => {
            document.documentElement.lang = prev;
        };
    }, [lang]);
    return null;
}
