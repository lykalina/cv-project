"use client";

import { useMutation } from "@apollo/client/react";
import { UpdateProfileSkillDocument, type Mastery } from "@/src/__generated__/graphql";

export function useUpdateSkill(userId: string) {
    const [updateSkill, { loading, error }] = useMutation(UpdateProfileSkillDocument);

    async function handleUpdate(name: string, categoryId: string, mastery: string) {
        await updateSkill({
            variables: { userId, name, categoryId, mastery: mastery as Mastery },
        });
    }

    return { handleUpdate, loading, error: error?.message ?? null };
}