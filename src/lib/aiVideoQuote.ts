/* ==================================================================
   Расчёт рекламного AI-ролика для калькулятора на /design/prices.

   Здесь только арифметика и проверки, без React и без текстов прайса:
   ставки приходят параметром из src/content/design/prices.ts, чтобы
   цена в тарифе и цена в калькуляторе не могли разойтись.

   Введённые значения не исправляются молча. Несовместимые параметры
   возвращаются ошибками, и суммы тогда нет: показывать цену заказа,
   который так собрать нельзя, хуже, чем не показывать никакой.
================================================================== */

import type { Lang } from "./i18n";

export type AiVideoRates = {
    /** шот из готового изображения клиента */
    clientShot: number;
    /** первый AI-шот ролика: изображение создаётся с нуля */
    newShot: number;
    /**
     * Каждый следующий AI-шот того же ролика. Дешевле первого: стиль,
     * герои и задание уже согласованы, и полную цену генерации с нуля
     * на каждый шот не умножаем.
     */
    newShotNext: number;
    /** озвучка за один интервал речи */
    voicePerStep: number;
    /** длина интервала озвучки, с */
    voiceStepSeconds: number;
    /** предельная длительность одного шота, с */
    shotMaxSeconds: number;
};

export type AiVideoLanguage = "ru" | "en";

/** Значения полей как есть — строками, ровно то, что ввёл человек. */
export type AiVideoInput = {
    duration: string;
    clientShots: string;
    newShots: string;
    voice: boolean;
    speech: string;
    language: AiVideoLanguage;
};

export type AiVideoField = "duration" | "clientShots" | "newShots" | "shots" | "speech";

export type AiVideoIssue = { field: AiVideoField; message: string };

export type AiVideoQuote = {
    /** первый AI-шот по полной цене, остальные — по цене следующего */
    newShots: { count: number; first: number; next: number; sum: number };
    clientShots: { count: number; unit: number; sum: number };
    voice: null | {
        language: AiVideoLanguage;
        seconds: number;
        billedSeconds: number;
        steps: number;
        sum: number;
    };
    total: number;
};

export type AiVideoResult = {
    issues: AiVideoIssue[];
    quote: AiVideoQuote | null;
};

/** Пределы полей. Шире — уже не «рекламный ролик», а отдельный проект. */
export const AI_VIDEO_LIMITS = {
    duration: { min: 1, max: 600 },
    shots: { min: 0, max: 60 },
} as const;

/* ------------------------------------------------------------------
   Тексты ошибок на двух языках. Живут здесь, а не в content/: в них
   подставляются числа, а функции нельзя передать пропом из серверной
   страницы в клиентский калькулятор — он получает только язык.
------------------------------------------------------------------ */
type CountField = "duration" | "clientShots" | "newShots" | "speech";

type Messages = {
    labels: Record<CountField, string>;
    required: (label: string) => string;
    integer: (label: string) => string;
    range: (label: string, min: number, max: number) => string;
    noShots: string;
    tooFewShots: (duration: number, minShots: number, shotMax: number, shots: number) => string;
    tooManyShots: (shots: number, duration: number) => string;
    speechTooLong: (speech: number, duration: number) => string;
};

const NB = "\u00a0";

const MESSAGES: Record<Lang, Messages> = {
    ru: {
        labels: {
            duration: "длительность ролика",
            clientShots: "число шотов из ваших изображений",
            newShots: "число AI-шотов",
            speech: "длительность речи",
        },
        required: (label) => `Укажите ${label}.`,
        integer: (label) => `${capitalize(label)}: только целое число.`,
        range: (label, min, max) => `${capitalize(label)}: от ${min} до ${max}.`,
        noShots: "Добавьте хотя бы один шот.",
        tooFewShots: (duration, minShots, shotMax, shots) =>
            `Ролику ${duration}${NB}с нужно минимум ${minShots} ${plural(minShots, SHOTS)} ` +
            `(шот — до ${shotMax}${NB}с), сейчас ${shots}.`,
        tooManyShots: (shots, duration) =>
            `${shots} ${plural(shots, SHOTS)} не уложатся в ${duration}${NB}с: на шот нужна хотя бы секунда.`,
        speechTooLong: (speech, duration) =>
            `Речь длиннее ролика: ${speech}${NB}с при ролике ${duration}${NB}с.`,
    },
    en: {
        labels: {
            duration: "video length",
            clientShots: "number of shots from your images",
            newShots: "number of AI shots",
            speech: "speech length",
        },
        required: (label) => `Enter the ${label}.`,
        integer: (label) => `${capitalize(label)}: whole numbers only.`,
        range: (label, min, max) => `${capitalize(label)}: from ${min} to ${max}.`,
        noShots: "Add at least one shot.",
        tooFewShots: (duration, minShots, shotMax, shots) =>
            `A ${duration}${NB}s video needs at least ${minShots} ${minShots === 1 ? "shot" : "shots"} ` +
            `(a shot is up to ${shotMax}${NB}s), you have ${shots}.`,
        tooManyShots: (shots, duration) =>
            `${shots} ${shots === 1 ? "shot" : "shots"} won't fit into ${duration}${NB}s: each shot needs at least a second.`,
        speechTooLong: (speech, duration) =>
            `Speech is longer than the video: ${speech}${NB}s for a ${duration}${NB}s video.`,
    },
};

export function quoteAiVideo(
    input: AiVideoInput,
    rates: AiVideoRates,
    lang: Lang = "ru",
): AiVideoResult {
    const issues: AiVideoIssue[] = [];
    const { duration: dLim, shots: sLim } = AI_VIDEO_LIMITS;
    const m = MESSAGES[lang];

    const duration = parseCount(input.duration, dLim.min, dLim.max, "duration", m, issues);
    const clientShots = parseCount(input.clientShots, sLim.min, sLim.max, "clientShots", m, issues);
    const newShots = parseCount(input.newShots, sLim.min, sLim.max, "newShots", m, issues);

    // Согласованность шотов и длительности проверяем, только когда
    // все три числа корректны — иначе сообщение было бы о мусоре.
    if (duration !== null && clientShots !== null && newShots !== null) {
        const shots = clientShots + newShots;
        const minShots = Math.ceil(duration / rates.shotMaxSeconds);
        if (shots === 0) {
            issues.push({ field: "shots", message: m.noShots });
        } else if (shots < minShots) {
            issues.push({
                field: "shots",
                message: m.tooFewShots(duration, minShots, rates.shotMaxSeconds, shots),
            });
        } else if (shots > duration) {
            issues.push({ field: "shots", message: m.tooManyShots(shots, duration) });
        }
    }

    let speech: number | null = null;
    if (input.voice) {
        speech = parseCount(input.speech, 1, dLim.max, "speech", m, issues);
        if (speech !== null && duration !== null && speech > duration) {
            issues.push({ field: "speech", message: m.speechTooLong(speech, duration) });
        }
    }

    if (issues.length > 0 || duration === null || clientShots === null || newShots === null) {
        return { issues, quote: null };
    }

    const quote: AiVideoQuote = {
        newShots: {
            count: newShots,
            first: rates.newShot,
            next: rates.newShotNext,
            sum: newShots === 0 ? 0 : rates.newShot + (newShots - 1) * rates.newShotNext,
        },
        clientShots: { count: clientShots, unit: rates.clientShot, sum: clientShots * rates.clientShot },
        voice: null,
        total: 0,
    };
    if (input.voice && speech !== null) {
        const steps = Math.ceil(speech / rates.voiceStepSeconds);
        quote.voice = {
            language: input.language,
            seconds: speech,
            billedSeconds: steps * rates.voiceStepSeconds,
            steps,
            sum: steps * rates.voicePerStep,
        };
    }
    quote.total = quote.newShots.sum + quote.clientShots.sum + (quote.voice?.sum ?? 0);
    return { issues, quote };
}

/** Целое неотрицательное число из поля или ошибка — без округлений и подстановок. */
function parseCount(
    raw: string,
    min: number,
    max: number,
    field: CountField,
    m: Messages,
    issues: AiVideoIssue[],
): number | null {
    const value = raw.trim();
    const label = m.labels[field];
    if (value === "") {
        issues.push({ field, message: m.required(label) });
        return null;
    }
    if (!/^\d+$/.test(value)) {
        issues.push({ field, message: m.integer(label) });
        return null;
    }
    const n = Number(value);
    if (n < min || n > max) {
        issues.push({ field, message: m.range(label, min, max) });
        return null;
    }
    return n;
}

export const SHOTS: Plural = ["шот", "шота", "шотов"];

type Plural = readonly [one: string, few: string, many: string];

/** «1 шот», «3 шота», «11 шотов» */
export function plural(n: number, forms: Plural): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
    return forms[2];
}

/** «4 500 ₽»: неразрывные пробелы, чтобы сумма не рвалась на две строки. */
/** Сумма в рублях на языке страницы: «6 200 ₽» / «6,200 RUB» */
export function formatPrice(n: number, lang: Lang): string {
    if (lang === "en") {
        return `${new Intl.NumberFormat("en-US").format(n)}${NB}RUB`;
    }
    return formatRub(n);
}

export function formatRub(n: number): string {
    return `${new Intl.NumberFormat("ru-RU").format(n).replace(/\s/g, "\u00a0")}\u00a0₽`;
}

function capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
