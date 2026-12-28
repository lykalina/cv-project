"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import type { FloatingSelectOption } from "@/components/floating-select/floating-select";

export function useSettingsTheme() {
    const { t } = useTranslation();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const themes: FloatingSelectOption[] = [
        { value: "light", label: t("settings.theme-light") },
        { value: "dark", label: t("settings.theme-dark") },
    ];

    function changeTheme(value: string) {
        setTheme(value);
    }

    return {
        themes,
        currentTheme: mounted ? (theme ?? "") : "",
        changeTheme,
    };
}