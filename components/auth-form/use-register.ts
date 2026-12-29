"use client";

import { useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { SignupDocument } from "@/src/__generated__/graphql";

export function useRegister() {
    const router = useRouter();

    const [execute, { loading, error, data }] = useMutation(SignupDocument, {
        fetchPolicy: "network-only",
    });

    useEffect(() => {
        if (!data) return;
        const { access_token, refresh_token } = data.signup;
        document.cookie = `access-token=${access_token}; path=/; max-age=86400; SameSite=Lax`;
        document.cookie = `refresh-token=${refresh_token}; path=/; max-age=604800; SameSite=Lax`;
        router.push("/users");
    }, [data, router]);

    async function register({
                                email,
                                password_hash,
                            }: {
        email: string;
        password_hash: string;
    }) {
        await execute({ variables: { email, password_hash } });
    }

    return { register, loading, error: error?.message ?? null };
}