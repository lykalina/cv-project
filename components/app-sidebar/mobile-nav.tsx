"use client";

import { usePathname } from "next/navigation";
import {
    userMainNavItems,
    adminMainNavItems,
    adminSecondaryNavItems,
} from "./sidebar-nav";
import { MobileNavItem } from "./mobile-nav-item";
import {useRole} from "@/components/auth-form/use-role";

export function MobileNav() {
    const pathname = usePathname();
    const role = useRole();
    const isAdmin = role === "Admin";

    const items = isAdmin
        ? [...adminMainNavItems, ...adminSecondaryNavItems]
        : userMainNavItems;

    return (
        <nav className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 items-center gap-3 overflow-x-auto bg-background px-2 py-2">
            {items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return <MobileNavItem key={item.href} {...item} active={active} />;
            })}
        </nav>
    );
}