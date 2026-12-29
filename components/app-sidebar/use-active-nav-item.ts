"use client";

import { usePathname } from "next/navigation";

export interface NavHrefItem {
    href: string;
}

export function useActiveNavItem<T extends NavHrefItem>(items: T[]) {
    const pathname = usePathname();

    let activeHref = "";

    items.forEach((item) => {
        const matches =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

        if (matches && item.href.length > activeHref.length) {
            activeHref = item.href;
        }
    });

    return activeHref;
}