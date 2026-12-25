"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import type { SidebarNavItem } from "./sidebar-nav";

export interface SidebarNavItemProps extends SidebarNavItem {
    active: boolean;
}

export function SidebarNavItem({ href, labelKey, icon: Icon, active }: SidebarNavItemProps) {
    const { t } = useTranslation();

    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-4 rounded-e-full px-[16px] py-[16px] text-sm transition-colors",
                active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
        >
            <Icon className="size-6 shrink-0" />
            <span className="text-[16px]">{t(labelKey)}</span>
        </Link>
    );
}