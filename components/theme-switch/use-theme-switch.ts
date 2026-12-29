"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export function useThemeSwitch() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = mounted && resolvedTheme === "dark";

    function toggle() {
        setTheme(isDark ? "light" : "dark");
    }

    return { isDark, toggle, mounted };
}