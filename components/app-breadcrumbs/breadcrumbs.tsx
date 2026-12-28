"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbs } from "./use-breadcrumbs";

export function Breadcrumbs() {
    const { t } = useTranslation();
    const items = useBreadcrumbs();

    if (items.length === 0) return null;

    return (
        <Breadcrumb className="pr-6 pl-[46px] py-4">
            <BreadcrumbList>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <div key={item.href} className="flex items-center gap-1.5 text-base">
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage>{t(item.labelKey)}</BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink href={item.href}>{t(item.labelKey)}</BreadcrumbLink>
                                )}
                            </BreadcrumbItem>
                            {!isLast && <BreadcrumbSeparator />}
                        </div>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}