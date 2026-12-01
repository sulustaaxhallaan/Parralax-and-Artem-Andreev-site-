"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LANGS, langFromPath, localePath, stripLang } from "@/lib/i18n";

/**
 * Переключатель языка: RU | EN.
 *
 * Ведёт на ту же страницу на другом языке, а не на главную — человек
 * остаётся там, где был. Цвета берутся токенами, как у BackHome, поэтому
 * кнопка перекрашивается под сайт, на котором стоит.
 *
 * floating — закреплённая кнопка в правом верхнем углу (портфолио,
 * Parralax, развилка). Без него — обычный элемент в строке, для шапки
 * прайса, где плавающая кнопка легла бы на саму шапку.
 */
export default function LangSwitch({
    floating = true,
    className = "",
}: {
    floating?: boolean;
    className?: string;
}) {
    const pathname = usePathname() ?? "/";
    const current = langFromPath(pathname);
    const base = stripLang(pathname);

    return (
        <nav
            aria-label="Language / Язык"
            className={`${
                floating ? "fixed right-4 top-4 z-[70]" : ""
            } inline-flex items-center gap-0.5 rounded-full border border-line bg-[rgba(3,6,13,0.72)] p-1 text-[0.7rem] uppercase tracking-[0.18em] sm:text-[0.76rem] ${className}`}
        >
            {LANGS.map((lang) => {
                const active = lang === current;
                return (
                    <Link
                        key={lang}
                        href={localePath(lang, base)}
                        hrefLang={lang}
                        lang={lang}
                        aria-current={active ? "page" : undefined}
                        aria-label={lang === "ru" ? "Русский" : "English"}
                        className={`rounded-full px-2.5 py-1 transition-colors duration-300 ${
                            active
                                ? "bg-[rgba(127,210,240,0.14)] text-accent"
                                : "text-ink-dim hover:text-accent"
                        }`}
                    >
                        {lang}
                    </Link>
                );
            })}
        </nav>
    );
}
