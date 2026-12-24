"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import type { Language } from "@/lib/i18n";

export function useLanguage() {
    const { i18n } = useTranslation();
    const router = useRouter();

    const currentLanguage = i18n.language as Language;

    function changeLanguage(lang: Language) {
        document.cookie = `i18n-lang=${lang}; path=/; max-age=31536000`;
        i18n.changeLanguage(lang);
        router.refresh();
    }

    function changeToRu() {
        changeLanguage("ru");
    }

    function changeToEn() {
        changeLanguage("en");
    }

    return { currentLanguage, changeToRu, changeToEn };
}