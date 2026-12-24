"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {useAuthTabs} from "@/components/auth-tabs/use-auth-tabs";
import {ThemeSwitch} from "@/components/theme-switch/theme-switch";
import {LanguageSwitch} from "@/components/lang-switch/language-switch";
import {useTranslation} from "react-i18next";
import {usePathname} from "next/navigation";

export function AuthTabs() {
    const { activeTab, onValueChange } = useAuthTabs();
    const { t } = useTranslation();

    const pathname = usePathname();
    if (pathname === "/forgot-password") return null;

    return (
        <header className="mt-[6px] text-sm flex justify-between items-center px-[6px]">
            <LanguageSwitch />
            <Tabs value={activeTab} onValueChange={onValueChange}>
                <TabsList variant="line">
                    <TabsTrigger value="login">{t("auth.login").toUpperCase()}</TabsTrigger>
                    <TabsTrigger value="register">{t("auth.register").toUpperCase()}</TabsTrigger>
                </TabsList>
            </Tabs>
            <ThemeSwitch />
        </header>
    );
}