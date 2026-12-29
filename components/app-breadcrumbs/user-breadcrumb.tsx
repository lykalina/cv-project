"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";
import {useUserProfile} from "@/app/(app)/users/[id]/profile/use-user-profile";

export function UserBreadcrumb({
                                   userId,
                                   isLast,
                               }: {
    userId: string;
    isLast: boolean;
}) {
    const { user, loading } = useUserProfile(userId);

    const name = user?.profile?.full_name ?? (loading ? "..." : userId);

    if (isLast) {
        return (
            <BreadcrumbItem>
                <BreadcrumbPage className="flex items-center gap-2 text-(--input-focus)">
                    <User className="size-4" />
                    {name}
                </BreadcrumbPage>
            </BreadcrumbItem>
        );
    }

    return (
        <BreadcrumbItem>
            <Link
                href={`/users/${userId}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
                <User className="size-4" />
                {name}
            </Link>
        </BreadcrumbItem>
    );
}