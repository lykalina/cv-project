"use client";

import {
    userMainNavItems,
    adminMainNavItems,
    adminSecondaryNavItems,
} from "./sidebar-nav";
import { MobileNavItem } from "./mobile-nav-item";
import { useRole } from "@/components/auth-form/use-role";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useActiveNavItem } from "./use-active-nav-item";

export function MobileNav() {
    const role = useRole();
    const { userId } = useCurrentUser();
    const isAdmin = role === "Admin";

    const baseItems = isAdmin
        ? [...adminMainNavItems, ...adminSecondaryNavItems]
        : userMainNavItems;

    function resolveHref(href: string, requiresUserId?: boolean) {
        if (!requiresUserId) return href;
        return `/users/${userId}/${href.slice(1)}`;
    }

    const items = baseItems
        .filter((item) => {
            if (!isAdmin && item.requiresUserId && !userId) return false;
            return true;
        })
        .map((item) => ({
            ...item,
            href: isAdmin ? item.href : resolveHref(item.href, item.requiresUserId),
        }));

    const activeHref = useActiveNavItem(items);

    return (
        <nav className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 items-center gap-2 overflow-x-auto border-t border-border bg-background px-2 py-2">
            {items.map((item) => (
                <MobileNavItem
                    key={item.href}
                    href={item.href}
                    labelKey={item.labelKey}
                    icon={item.icon}
                    active={item.href === activeHref}
                />
            ))}
        </nav>
    );
}