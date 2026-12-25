"use client";

import { useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { ForgotPasswordDocument } from "@/src/__generated__/graphql";

export function useForgotPassword() {
    const router = useRouter();

    const [execute, { loading, error, data }] = useMutation(ForgotPasswordDocument, {
        fetchPolicy: "network-only",
    });

    useEffect(() => {
        if (!data) return;
        router.push("/login");
    }, [data, router]);

    async function forgotPassword({ email }: { email: string }) {
        await execute({ variables: { email } });
    }

    return { forgotPassword, loading, error: error?.message ?? null };
}