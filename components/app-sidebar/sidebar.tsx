"use client";

import {
    userMainNavItems,
    adminMainNavItems,
    adminSecondaryNavItems,
} from "./sidebar-nav";
import { SidebarNavItem } from "./sidebar-nav-item";
import { useRole } from "@/components/auth-form/use-role";
import { SidebarUser } from "@/components/app-sidebar/sidebar-user";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useActiveNavItem } from "./use-active-nav-item";

export function Sidebar() {
    const role = useRole();
    const { userId } = useCurrentUser();
    const isAdmin = role === "Admin";

    const primaryItems = isAdmin ? adminMainNavItems : userMainNavItems;

    function resolveHref(href: string, requiresUserId?: boolean) {
        if (!requiresUserId) return href;
        return `/users/${userId}/${href.slice(1)}`;
    }

    const visiblePrimaryItems = primaryItems
        .filter((item) => {
            if (!isAdmin && item.requiresUserId && !userId) return false;
            return true;
        })
        .map((item) => ({
            ...item,
            href: isAdmin ? item.href : resolveHref(item.href, item.requiresUserId),
        }));

    const visibleSecondaryItems = isAdmin ? adminSecondaryNavItems : [];

    const allItems = [...visiblePrimaryItems, ...visibleSecondaryItems];
    const activeHref = useActiveNavItem(allItems);

    return (
        <aside className="hidden md:flex h-screen w-[200px] shrink-0 flex-col bg-background pt-[44px]">
            <nav className="flex flex-col gap-1">
                {visiblePrimaryItems.map((item) => (
                    <SidebarNavItem
                        key={item.href}
                        href={item.href}
                        labelKey={item.labelKey}
                        icon={item.icon}
                        active={item.href === activeHref}
                    />
                ))}

                {isAdmin && (
                    <>
                        <div className="my-3 h-px bg-border" />
                        {visibleSecondaryItems.map((item) => (
                            <SidebarNavItem
                                key={item.href}
                                href={item.href}
                                labelKey={item.labelKey}
                                icon={item.icon}
                                active={item.href === activeHref}
                            />
                        ))}
                    </>
                )}
            </nav>
            <SidebarUser />
        </aside>
    );
}