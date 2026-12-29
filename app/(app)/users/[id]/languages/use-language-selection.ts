"use client";

import { useState } from "react";

export function useLanguageSelection() {
    const [removeMode, setRemoveMode] = useState(false);
    const [selectedNames, setSelectedNames] = useState<string[]>([]);

    function toggleSelect(name: string) {
        setSelectedNames((prev) =>
            prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
        );
    }

    function startRemoveMode() {
        setRemoveMode(true);
        setSelectedNames([]);
    }

    function cancelRemoveMode() {
        setRemoveMode(false);
        setSelectedNames([]);
    }

    function clearSelection() {
        setSelectedNames([]);
        setRemoveMode(false);
    }

    return {
        removeMode,
        selectedNames,
        toggleSelect,
        startRemoveMode,
        cancelRemoveMode,
        clearSelection,
    };
}