"use client";

import { useTranslation } from "react-i18next";
import type { FloatingSelectOption } from "@/components/floating-select/floating-select";

export function useSettingsLanguage() {
    const { t, i18n } = useTranslation();

    const languages: FloatingSelectOption[] = [
        { value: "ru", label: t("settings.language-ru") },
        { value: "en", label: t("settings.language-en") },
    ];

    const currentLanguage = i18n.language?.split("-")[0] ?? "ru";

    function changeLanguage(value: string) {
        document.cookie = `i18n-lang=${value}; path=/; max-age=31536000`;
        i18n.changeLanguage(value);
        window.location.reload();
    }

    return {
        languages,
        currentLanguage,
        changeLanguage,
    };
}