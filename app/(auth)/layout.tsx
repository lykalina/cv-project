"use client";

import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/theme-switch/theme-switch";
import { LanguageSwitch } from "@/components/lang-switch/language-switch";
import {TabConfig} from "@/components/auth-tabs/use-tabs";
import {AppTabs} from "@/components/auth-tabs/app-tabs";

const AUTH_TABS: TabConfig[] = [
    { value: "login", labelKey: "auth.login", href: "/login" },
    { value: "register", labelKey: "auth.register", href: "/register" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const showHeader = pathname !== "/forgot-password";

    return (
        <div className="min-h-screen flex flex-col">
            {showHeader && (
                <header className="mt-[6px] text-sm flex justify-between items-center px-[6px]">
                    <LanguageSwitch />
                    <AppTabs tabs={AUTH_TABS} />
                    <ThemeSwitch />
                </header>
            )}
            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-[560px]">{children}</div>
            </div>
        </div>
    );
}