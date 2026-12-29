"use client";

import { useRef } from "react";
import { Upload } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "react-i18next";

export interface AvatarUploadProps {
    avatar: string | null;
    pendingAvatar: string | null;
    initials: string;
    editable: boolean;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function AvatarUpload({
                                 avatar,
                                 pendingAvatar,
                                 initials,
                                 editable,
                                 onFileChange,
                             }: AvatarUploadProps) {
    const { t } = useTranslation();
    const inputRef = useRef<HTMLInputElement>(null);

    function openFileDialog() {
        inputRef.current?.click();
    }

    const displayAvatar = pendingAvatar ?? avatar;

    return (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
            <Avatar className="size-[120px]">
                {displayAvatar ? (
                    <AvatarImage
                        src={
                            displayAvatar.startsWith("data:")
                                ? displayAvatar
                                : `data:image/png;base64,${displayAvatar}`
                        }
                        alt={initials}
                    />
                ) : null}
                <AvatarFallback className="bg-muted text-4xl text-muted-foreground">
                    {initials}
                </AvatarFallback>
            </Avatar>

            {editable && (
                <div className="flex flex-col items-center sm:items-start">
                    <button
                        type="button"
                        onClick={openFileDialog}
                        className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-(--input-focus) cursor-pointer"
                    >
                        <Upload className="size-5" />
                        {t("profile.upload-avatar")}
                    </button>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {t("profile.upload-avatar-hint")}
                    </p>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/gif"
                        className="hidden"
                        onChange={onFileChange}
                    />
                </div>
            )}
        </div>
    );
}