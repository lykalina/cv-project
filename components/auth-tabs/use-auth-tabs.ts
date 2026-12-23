"use client";

import { usePathname, useRouter } from "next/navigation";

export type AuthTab = "login" | "register";

const ROUTES: Record<AuthTab, string> = {
    login: "/login",
    register: "/register",
};

export function useAuthTabs() {
    const pathname = usePathname();
    const router = useRouter();

    const activeTab: AuthTab = pathname.startsWith("/register")
        ? "register"
        : "login";

    function onValueChange(value: string) {
        const tab = value as AuthTab;
        if (ROUTES[tab]) {
            router.push(ROUTES[tab]);
        }
    }

    return { activeTab, onValueChange };
}