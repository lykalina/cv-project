"use client";

import { useState } from "react";

export type SkillDialogMode = "add" | "update";

export interface SkillDialogState {
    open: boolean;
    mode: SkillDialogMode;
    initialName: string;
    initialMastery: string;
    initialCategoryId: string;
}

export function useSkillDialog() {
    const [state, setState] = useState<SkillDialogState>({
        open: false,
        mode: "add",
        initialName: "",
        initialMastery: "",
        initialCategoryId: "",
    });

    function openAdd() {
        setState({
            open: true,
            mode: "add",
            initialName: "",
            initialMastery: "",
            initialCategoryId: "",
        });
    }

    function openUpdate(name: string, mastery: string, categoryId: string) {
        setState({
            open: true,
            mode: "update",
            initialName: name,
            initialMastery: mastery,
            initialCategoryId: categoryId,
        });
    }

    function close() {
        setState((prev) => ({ ...prev, open: false }));
    }

    return { state, openAdd, openUpdate, close };
}