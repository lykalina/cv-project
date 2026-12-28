"use client";

import { useQuery } from "@apollo/client/react";
import {
    UserDocument,
    DepartmentsDocument,
    PositionsDocument,
} from "@/src/__generated__/graphql";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

export function useUserProfile(userId: string) {
    const { userId: currentUserId } = useCurrentUser();

    const {
        data: userData,
        loading: userLoading,
        error: userError,
        refetch: refetchUser,
    } = useQuery(UserDocument, {
        variables: { userId },
        skip: !userId,
        fetchPolicy: "cache-and-network",
    });

    const { data: departmentsData } = useQuery(DepartmentsDocument, {
        fetchPolicy: "cache-first",
    });

    const { data: positionsData } = useQuery(PositionsDocument, {
        fetchPolicy: "cache-first",
    });

    return {
        user: userData?.user ?? null,
        departments: departmentsData?.departments ?? [],
        positions: positionsData?.positions ?? [],
        isOwn: !!currentUserId && currentUserId === userId,
        loading: userLoading,
        error: userError,
        refetch: refetchUser,
    };
}