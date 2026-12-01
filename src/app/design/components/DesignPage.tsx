import BackHome from "../../components/BackHome";
import LangSwitch from "../../components/LangSwitch";
import type { Lang } from "@/lib/i18n";
import { LangProvider } from "@/lib/lang-context";
import DesignSite from "./DesignSite";
import MobileSite from "./mobile/MobileSite";

/**
 * Портфолио существует в двух версиях, и это не адаптив одной вёрстки.
 *
 * Десктоп — сцена: секции проявляются и гаснут в одном неподвижном
 * кадре. Телефон — обычная страница с обычной прокруткой. Сцена на нём
 * не прижилась: прокрутка меняла прозрачность вместо положения, и сайт
 * казался застрявшим; восемь полноэкранных слоёв переполняли память
 * Safari; а вписывание секции в экран давило текст до 11px.
 *
 * Мобильная разметка отдаётся сервером и приходит готовой — аудитория
 * в основном мобильная. Сцена подключается уже в браузере, когда
 * известна ширина окна.
 */

export default function DesignPage({ lang }: { lang: Lang }) {
    return (
        <main className="relative">
            {/* Стоит снаружи DesignSite: нужна в обеих версиях */}
            <BackHome lang={lang} />
            <LangSwitch />
            {/* Сцена клиентская и узнаёт язык из контекста,
                мобильная версия серверная — получает его пропом */}
            <LangProvider lang={lang}>
                <DesignSite mobile={<MobileSite lang={lang} />} />
            </LangProvider>
        </main>
    );
}
