"use client";

import { useState } from "react";

function readAsBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(",")[1] ?? "");
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export function useAvatarUpload() {
    const [pendingAvatar, setPendingAvatar] = useState<string | null>(null);

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 0.5 * 1024 * 1024) {
            return;
        }

        const base64 = await readAsBase64(file);
        setPendingAvatar(base64);
    }

    function resetPendingAvatar() {
        setPendingAvatar(null);
    }

    return {
        pendingAvatar,
        handleFileChange,
        resetPendingAvatar,
    };
}