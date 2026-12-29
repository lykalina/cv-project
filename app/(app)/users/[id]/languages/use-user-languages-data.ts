"use client";

import { useQuery } from "@apollo/client/react";
import {
    UserDocument,
    LanguagesDocument,
} from "@/src/__generated__/graphql";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

export interface UserLanguage {
    id: string;
    name: string;
    proficiency: string;
}

export function useUserLanguagesData(userId: string) {
    const { userId: currentUserId } = useCurrentUser();

    const {
        data: userData,
        loading: userLoading,
        error: userError,
        refetch,
    } = useQuery(UserDocument, {
        variables: { userId },
        skip: !userId,
        fetchPolicy: "cache-and-network",
    });

    const { data: languagesData } = useQuery(LanguagesDocument, {
        fetchPolicy: "cache-first",
    });

    const user = userData?.user ?? null;
    const profile = user?.profile ?? null;

    const userLanguages: UserLanguage[] = (profile?.languages ?? []).map((l) => ({
        id: l.id,
        name: l.name,
        proficiency: l.proficiency,
    }));

    const allLanguages = languagesData?.languages ?? [];
    const isOwn = !!currentUserId && currentUserId === userId;

    return {
        user,
        profile,
        userLanguages,
        allLanguages,
        isOwn,
        loading: userLoading,
        error: userError,
        refetch,
    };
}