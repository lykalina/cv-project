"use client";

import { useRole } from "@/components/auth-form/use-role";

export function useCanEdit(isOwn: boolean) {
    const role = useRole();
    const isAdmin = role === "Admin";
    const canEdit = isOwn || isAdmin;

    return { isAdmin, canEdit };
}