"use client";

import { useRef } from "react";
import { Upload } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "react-i18next";
import { useAvatarUpload } from "./use-avatar-upload";

export interface AvatarUploadProps {
    userId: string;
    avatar: string | null;
    initials: string;
    editable: boolean;
    onUploaded: () => void;
}

export function AvatarUpload({
                                 userId,
                                 avatar,
                                 initials,
                                 editable,
                                 onUploaded,
                             }: AvatarUploadProps) {
    const { t } = useTranslation();
    const inputRef = useRef<HTMLInputElement>(null);
    const { handleFileChange } = useAvatarUpload(userId, onUploaded);

    function openFileDialog() {
        inputRef.current?.click();
    }

    return (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
            <Avatar className="size-[120px]">
                {avatar ? (
                    <AvatarImage
                        src={avatar.startsWith("data:") ? avatar : `data:image/png;base64,${avatar}`}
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
                        onChange={handleFileChange}
                    />
                </div>
            )}
        </div>
    );
}