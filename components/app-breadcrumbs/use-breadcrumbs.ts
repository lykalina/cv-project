"use client";

import { usePathname } from "next/navigation";

export interface BreadcrumbItem {
    href: string;
    labelKey: string;
}

const SEGMENT_LABELS: Record<string, string> = {
    users: "nav.employees",
    projects: "nav.projects",
    cvs: "nav.cvs",
    departments: "nav.departments",
    positions: "nav.positions",
    skills: "nav.skills",
    languages: "nav.languages",
    settings: "nav.settings",
};

export function useBreadcrumbs() {
    const pathname = usePathname();
    const segments = pathname.split("/").filter(Boolean);

    return segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        const labelKey = SEGMENT_LABELS[segment] ?? `breadcrumbs.${segment}`;
        return { href, labelKey };
    });
}