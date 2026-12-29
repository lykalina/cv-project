"use client";

import Link from "next/link";
import { Settings, ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLogout } from "./use-logout";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useTranslation } from "react-i18next";
import { IconTextButton } from "@/components/icon-text-button/icon-text-button";

export function SidebarUser() {
    const { user } = useCurrentUser();
    const { logout } = useLogout();
    const { t } = useTranslation();

    const fullName = user?.profile?.full_name ?? "";
    const avatar = user?.profile?.avatar ?? null;
    const userId = user?.id;

    const initials = fullName
        ? fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
        : "?";

    return (
        <div className="mt-auto flex flex-col gap-4 px-[16px] pb-[24px]">
            <Link
                href={`/users/${userId}`}
                className="flex items-center gap-3 rounded-full px-1 py-1 transition-colors hover:bg-muted"
            >
                <Avatar className="size-10">
                    {avatar ? (
                        <AvatarImage
                            src={avatar.startsWith("data:") ? avatar : `data:image/png;base64,${avatar}`}
                            alt={fullName}
                        />
                    ) : null}
                    <AvatarFallback className="bg-(--button) text-white text-sm">
                        {initials}
                    </AvatarFallback>
                </Avatar>
                <span className="truncate text-[15px] text-foreground">
          {fullName || "..."}
        </span>
            </Link>

            <div className="flex items-center justify-between">
                <IconTextButton
                    onClick={logout}
                    icon={<ChevronLeft className="size-4" />}
                    className="rounded-full py-1.5 hover:bg-muted"
                >
                    {t("nav.exit")}
                </IconTextButton>

                <Link
                    href="/settings"
                    className="flex items-center justify-center rounded-full p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label={t("nav.settings")}
                >
                    <Settings className="size-5" />
                </Link>
            </div>
        </div>
    );
}