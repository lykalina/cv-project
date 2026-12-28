"use client";

import {useUserProfile} from "@/app/(app)/users/[id]/profile/use-user-profile";

export function useUserProfilePage(userId: string) {
    const { user, departments, positions, isOwn, loading, error, refetch } =
        useUserProfile(userId);

    const fullName = user?.profile?.full_name ?? "";
    const firstName = user?.profile?.first_name ?? "";
    const lastName = user?.profile?.last_name ?? "";
    const avatar = user?.profile?.avatar ?? null;
    const email = user?.email ?? "";
    const departmentId = user?.department?.id ?? "";
    const positionId = user?.position?.id ?? "";

    const initials = fullName
        ? fullName
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "?";

    const createdRaw = user?.created_at ?? "";
    const createdDate = createdRaw
        ? new Date(/^\d+$/.test(createdRaw) ? Number(createdRaw) : createdRaw)
        : null;

    const memberSince = createdDate
        ? createdDate.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
        })
        : "";

    return {
        user,
        departments,
        positions,
        isOwn,
        loading,
        error,
        refetch,
        fullName,
        firstName,
        lastName,
        avatar,
        email,
        departmentId,
        positionId,
        initials,
        memberSince,
    };
}