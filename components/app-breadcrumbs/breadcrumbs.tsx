"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbs } from "./use-breadcrumbs";
import { UserBreadcrumb } from "./user-breadcrumb";

export function Breadcrumbs() {
    const { t } = useTranslation();
    const items = useBreadcrumbs();

    if (items.length === 0) return null;

    return (
        <Breadcrumb className="px-6 py-4">
            <BreadcrumbList>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    if (item.type === "user") {
                        return (
                            <Fragment key={`user-${item.userId}`}>
                                <UserBreadcrumb userId={item.userId} isLast={isLast} />
                                {!isLast && <BreadcrumbSeparator />}
                            </Fragment>
                        );
                    }

                    return (
                        <Fragment key={item.href}>
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage>{t(item.labelKey)}</BreadcrumbPage>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className="transition-colors hover:text-foreground"
                                    >
                                        {t(item.labelKey)}
                                    </Link>
                                )}
                            </BreadcrumbItem>
                            {!isLast && <BreadcrumbSeparator />}
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}