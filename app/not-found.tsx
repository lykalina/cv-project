"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function NotFound() {
    const { t } = useTranslation();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
            <h1 className="text-[80px] font-bold leading-none text-foreground">404</h1>
            <p className="text-lg text-muted-foreground">{t("not-found.message")}</p>
            <Link
                href="/users"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
                {t("not-found.go-home")}
            </Link>
        </div>
    );
}