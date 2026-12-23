import { Roboto } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";
import { cookies } from "next/headers";
import type { Language } from "@/lib/i18n";
import {Suspense} from "react";

const roboto = Roboto({
    weight: ["400", "500", "700"],
    subsets: ["latin", "cyrillic"],
    variable: "--font-roboto",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru" className={roboto.variable} suppressHydrationWarning>
        <body>
            <Suspense fallback={null}>
                <LayoutWithCookies>{children}</LayoutWithCookies>
            </Suspense>
        </body>
        </html>
    );
}

async function LayoutWithCookies({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const lang = (cookieStore.get("i18n-lang")?.value ?? "ru") as Language;
    return <Providers initialLanguage={lang}>{children}</Providers>;
}