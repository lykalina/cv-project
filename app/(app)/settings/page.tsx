"use client";

import { useTranslation } from "react-i18next";
import { FloatingSelect } from "@/components/floating-select/floating-select";
import { useSettingsLanguage } from "./use-settings-language";
import { useSettingsTheme } from "./use-settings-theme";

export default function SettingsPage() {
    const { t } = useTranslation();
    const { languages, currentLanguage, changeLanguage } = useSettingsLanguage();
    const { themes, currentTheme, changeTheme } = useSettingsTheme();

    return (
        <div className="flex flex-col mx-auto gap-6 px-6 py-4 max-w-[560px] mt-[20px]">
            <FloatingSelect
                id="settings-language"
                label={t("settings.language")}
                options={languages}
                value={currentLanguage}
                onValueChange={changeLanguage}
            />
            <FloatingSelect
                id="settings-theme"
                label={t("settings.theme")}
                options={themes}
                value={currentTheme}
                onValueChange={changeTheme}
            />
        </div>
    );
}