"use client";

import { usePathname } from "next/navigation";

export type BreadcrumbItem =
    | { type: "link"; href: string; labelKey: string }
    | { type: "user"; userId: string };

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

const USER_TABS = new Set(["profile", "skills", "languages"]);

export function useBreadcrumbs(): BreadcrumbItem[] {
    const pathname = usePathname();
    const segments = pathname.split("/").filter(Boolean);

    const items: BreadcrumbItem[] = [];
    let i = 0;

    while (i < segments.length) {
        const segment = segments[i];

        if (segment === "users" && segments[i + 1]) {
            items.push({ type: "link", href: "/users", labelKey: "nav.employees" });
            items.push({ type: "user", userId: segments[i + 1] });
            i += 2;
            if (segments[i] && USER_TABS.has(segments[i])) {
                i += 1;
            }
            continue;
        }

        const href = "/" + segments.slice(0, i + 1).join("/");
        const labelKey = SEGMENT_LABELS[segment] ?? `breadcrumbs.${segment}`;
        items.push({ type: "link", href, labelKey });
        i += 1;
    }

    return items;
}