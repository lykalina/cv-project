"use client";

import { useMutation } from "@apollo/client/react";
import {
    UpdateProfileLanguageDocument,
    type Proficiency,
} from "@/src/__generated__/graphql";

export function useUpdateLanguage(userId: string) {
    const [updateLanguage, { loading, error }] = useMutation(UpdateProfileLanguageDocument);

    async function handleUpdate(name: string, proficiency: string) {
        await updateLanguage({
            variables: { userId, name, proficiency: proficiency as Proficiency },
        });
    }

    return { handleUpdate, loading, error: error?.message ?? null };
}