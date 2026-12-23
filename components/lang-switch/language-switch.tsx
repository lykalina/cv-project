"use client";

import { Button } from "@/components/ui/button";
import {useLanguage} from "@/components/lang-switch/use-language";

export function LanguageSwitch() {
    const { currentLanguage, changeLanguage } = useLanguage();

    return (
        <div className="flex gap-1">
            <Button
                variant={currentLanguage === "ru" ? "default" : "ghost"}
                size="sm"
                onClick={() => changeLanguage("ru")}
                className="cursor-pointer"
            >
                RU
            </Button>
            <Button
                variant={currentLanguage === "en" ? "default" : "ghost"}
                size="sm"
                onClick={() => changeLanguage("en")}
                className="cursor-pointer"
            >
                EN
            </Button>
        </div>
    );
}