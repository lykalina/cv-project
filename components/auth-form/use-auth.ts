"use client";

import { useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoginDocument } from "@/src/__generated__/graphql";

export function useAuth() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [execute, { loading, error, data }] = useMutation(LoginDocument, {
        fetchPolicy: "network-only",
    });

    useEffect(() => {
        if (!data) return;
        const { access_token, refresh_token, user } = data.login;

        document.cookie = `access-token=${access_token}; path=/; max-age=86400; SameSite=Lax`;
        document.cookie = `refresh-token=${refresh_token}; path=/; max-age=604800; SameSite=Lax`;
        document.cookie = `user-role=${user.role}; path=/; max-age=86400; SameSite=Lax`;
        document.cookie = `user-id=${user.id}; path=/; max-age=86400; SameSite=Lax`;

        router.push("/users");
    }, [data, router]);

    async function login({
                             email,
                             password_hash,
                         }: {
        email: string;
        password_hash: string;
    }) {
        await execute({ variables: { email, password_hash } });
    }

    return { login, loading, error: error?.message ?? null };
}