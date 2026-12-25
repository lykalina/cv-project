import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import ru from "./../public/locales/ru/ru-common.json";
import en from "./../public/locales/en/en-common.json";

export type Language = "ru" | "en";

export function createI18n(lang: Language = "ru") {
    const instance = i18next.createInstance();
    instance.use(initReactI18next).init({
        resources: {
            ru: { common: ru },
            en: { common: en },
        },
        lng: lang,
        fallbackLng: "ru",
        defaultNS: "common",
        interpolation: { escapeValue: false },
        react: { useSuspense: false },
    });
    return instance;
}