"use client";

import { useMutation } from "@apollo/client/react";
import { DeleteProfileSkillDocument } from "@/src/__generated__/graphql";

export function useDeleteSkill(userId: string) {
    const [deleteSkill, { loading, error }] = useMutation(DeleteProfileSkillDocument);

    async function handleDelete(name: string) {
        await deleteSkill({ variables: { userId, name } });
    }

    return { handleDelete, loading, error: error?.message ?? null };
}