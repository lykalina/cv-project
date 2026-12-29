"use client";

import { useState } from "react";

export type LanguageDialogMode = "add" | "update";

export interface LanguageDialogState {
    open: boolean;
    mode: LanguageDialogMode;
    initialName: string;
    initialProficiency: string;
}

export function useLanguageDialog() {
    const [state, setState] = useState<LanguageDialogState>({
        open: false,
        mode: "add",
        initialName: "",
        initialProficiency: "",
    });

    function openAdd() {
        setState({
            open: true,
            mode: "add",
            initialName: "",
            initialProficiency: "",
        });
    }

    function openUpdate(name: string, proficiency: string) {
        setState({
            open: true,
            mode: "update",
            initialName: name,
            initialProficiency: proficiency,
        });
    }

    function close() {
        setState((prev) => ({ ...prev, open: false }));
    }

    return { state, openAdd, openUpdate, close };
}