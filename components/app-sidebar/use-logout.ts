"use client";

import { useRouter } from "next/navigation";
import { useApolloClient } from "@apollo/client/react";

export function useLogout() {
    const router = useRouter();
    const client = useApolloClient();

    function logout() {
        document.cookie = "access-token=; path=/; max-age=0";
        document.cookie = "refresh-token=; path=/; max-age=0";
        document.cookie = "user-role=; path=/; max-age=0";
        document.cookie = "user-id=; path=/; max-age=0";

        client.clearStore().then(() => {
            router.push("/login");
        });
    }

    return { logout };
}