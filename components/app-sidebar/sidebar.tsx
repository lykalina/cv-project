"use client";

import { usePathname } from "next/navigation";
import {
    userMainNavItems,
    adminMainNavItems,
    adminSecondaryNavItems,
} from "./sidebar-nav";
import { SidebarNavItem } from "./sidebar-nav-item";
import {useRole} from "@/components/auth-form/use-role";
import {SidebarUser} from "@/components/app-sidebar/sidebar-user";

export function Sidebar() {
    const pathname = usePathname();
    const role = useRole();
    const isAdmin = role === "Admin";

    const primaryItems = isAdmin ? adminMainNavItems : userMainNavItems;

    return (
        <aside className="hidden md:flex h-screen w-[200px] shrink-0 flex-col bg-background pt-[44px]">
            <nav className="flex flex-col gap-1">
                {primaryItems.map((item) => {
                    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return <SidebarNavItem key={item.href} {...item} active={active} />;
                })}

                {isAdmin && (
                    <>
                        <div className="my-3 h-px bg-border" />
                        {adminSecondaryNavItems.map((item) => {
                            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                            return <SidebarNavItem key={item.href} {...item} active={active} />;
                        })}
                    </>
                )}
            </nav>
            <SidebarUser />
        </aside>
    );
}