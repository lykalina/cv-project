"use client";

import { usePathname, useRouter } from "next/navigation";

export interface TabConfig {
    value: string;
    labelKey: string;
    href: string;
}

export function useTabs(tabs: TabConfig[]) {
    const pathname = usePathname();
    const router = useRouter();

    const activeTab =
        tabs.find((tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`))?.value ??
        tabs[0]?.value ??
        "";

    function onValueChange(value: string) {
        const tab = tabs.find((t) => t.value === value);
        if (tab) {
            router.push(tab.href);
        }
    }

    return { activeTab, onValueChange };
}