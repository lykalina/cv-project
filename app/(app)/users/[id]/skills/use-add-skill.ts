"use client";

import { useMutation } from "@apollo/client/react";
import { AddProfileSkillDocument, type Mastery } from "@/src/__generated__/graphql";

export function useAddSkill(userId: string) {
    const [addSkill, { loading, error }] = useMutation(AddProfileSkillDocument);

    async function handleAdd(name: string, categoryId: string, mastery: string) {
        await addSkill({
            variables: { userId, name, categoryId, mastery: mastery as Mastery },
        });
    }

    return { handleAdd, loading, error: error?.message ?? null };
}