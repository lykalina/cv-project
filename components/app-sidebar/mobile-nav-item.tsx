"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import type { SidebarNavItem } from "./sidebar-nav";

export interface MobileNavItemProps extends SidebarNavItem {
    active: boolean;
}

export function MobileNavItem({
                                  href,
                                  labelKey,
                                  icon: Icon,
                                  active,
                              }: MobileNavItemProps) {
    const { t } = useTranslation();

    return (
        <Link
            href={href}
            className={cn(
                "flex shrink-0 flex-col items-center gap-1 rounded-full px-4 py-2 text-xs transition-colors",
                active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
            )}
        >
            <Icon className="size-5 shrink-0" />
            <span>{t(labelKey)}</span>
        </Link>
    );
}