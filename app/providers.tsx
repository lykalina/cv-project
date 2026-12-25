"use client";

import { useMemo } from "react";
import { ApolloClient, HttpLink, InMemoryCache, from } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { setContext } from "@apollo/client/link/context";
import { ThemeProvider } from "next-themes";
import { I18nextProvider } from "react-i18next";
import { createI18n, type Language } from "@/lib/i18n";
import { errorLink } from "@/lib/apollo-error-link";

function getCookie(name: string): string | undefined {
    if (typeof document === "undefined") return undefined;
    return document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`))
        ?.split("=")[1];
}

export function Providers({
                              children,
                              initialLanguage,
                          }: {
    children: React.ReactNode;
    initialLanguage: Language;
}) {
    const i18n = useMemo(() => createI18n(initialLanguage), [initialLanguage]);

    const apolloClient = useMemo(() => {
        const authLink = setContext((_, { headers }) => {
            const token = getCookie("access-token");
            return {
                headers: {
                    ...headers,
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            };
        });

        const httpLink = new HttpLink({
            uri: process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "http://localhost:4000/",
        });

        return new ApolloClient({
            cache: new InMemoryCache(),
            link: from([errorLink, authLink, httpLink]),
        });
    }, []);

    return (
        <ApolloProvider client={apolloClient}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
            </ThemeProvider>
        </ApolloProvider>
    );
}