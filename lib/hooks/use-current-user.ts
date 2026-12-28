"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@apollo/client/react";
import { UserDocument } from "@/src/__generated__/graphql";

function readCookie(name: string): string | undefined {
    return document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`))
        ?.split("=")[1];
}

export function useCurrentUser() {
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        const id = readCookie("user-id");
        if (id) setUserId(id);
    }, []);

    const { data, loading, error } = useQuery(UserDocument, {
        variables: { userId: userId ?? "" },
        skip: !userId,
        fetchPolicy: "cache-first",
    });

    const user = data?.user ?? null;

    return {
        user,
        userId: user?.id ?? userId ?? null,
        loading,
        error,
    };
}