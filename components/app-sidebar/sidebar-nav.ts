import type { LucideIcon } from "lucide-react";
import {
    Users,
    Folder,
    FileText,
    Building2,
    Briefcase,
    TrendingUp,
    Languages,
} from "lucide-react";

export interface SidebarNavItem {
    href: string;
    labelKey: string;
    icon: LucideIcon;
    requiresUserId?: boolean;
}

export const userMainNavItems: SidebarNavItem[] = [
    { href: "/users", labelKey: "nav.employees", icon: Users },
    { href: "/skills", labelKey: "nav.skills", icon: TrendingUp, requiresUserId: true },
    { href: "/languages", labelKey: "nav.languages", icon: Languages, requiresUserId: true },
    { href: "/cvs", labelKey: "nav.cvs", icon: FileText },
];

export const adminMainNavItems: SidebarNavItem[] = [
    { href: "/users", labelKey: "nav.employees", icon: Users },
    { href: "/projects", labelKey: "nav.projects", icon: Folder },
    { href: "/cvs", labelKey: "nav.cvs", icon: FileText },
];

export const adminSecondaryNavItems: SidebarNavItem[] = [
    { href: "/departments", labelKey: "nav.departments", icon: Building2 },
    { href: "/positions", labelKey: "nav.positions", icon: Briefcase },
    { href: "/skills", labelKey: "nav.skills", icon: TrendingUp },
    { href: "/languages", labelKey: "nav.languages", icon: Languages },
];