"use client";

import { useMutation } from "@apollo/client/react";
import { DeleteProfileLanguageDocument } from "@/src/__generated__/graphql";

export function useDeleteLanguage(userId: string) {
    const [deleteLanguage, { loading, error }] = useMutation(DeleteProfileLanguageDocument);

    async function handleDelete(name: string) {
        await deleteLanguage({ variables: { userId, name } });
    }

    return { handleDelete, loading, error: error?.message ?? null };
}