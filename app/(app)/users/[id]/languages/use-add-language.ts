"use client";

import { useMutation } from "@apollo/client/react";
import {
    AddProfileLanguageDocument,
    type Proficiency,
} from "@/src/__generated__/graphql";

export function useAddLanguage(userId: string) {
    const [addLanguage, { loading, error }] = useMutation(AddProfileLanguageDocument);

    async function handleAdd(name: string, proficiency: string) {
        await addLanguage({
            variables: { userId, name, proficiency: proficiency as Proficiency },
        });
    }

    return { handleAdd, loading, error: error?.message ?? null };
}