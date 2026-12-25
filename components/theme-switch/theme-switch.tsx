"use client";

import { Switch } from "@/components/ui/switch";
import { Moon, Sun } from "lucide-react";
import {useThemeSwitch} from "@/components/theme-switch/use-theme-switch";

export function ThemeSwitch() {
    const { isDark, toggle, mounted } = useThemeSwitch();

    return (
        <div className="flex items-center gap-2">
            <Sun className="size-4" />
            <Switch
                checked={isDark}
                onCheckedChange={toggle}
                disabled={!mounted}
                aria-label="Переключить тему"
                className="cursor-pointer"
            />
            <Moon className="size-4" />
        </div>
    );
}