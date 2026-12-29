"use client";

import { cn } from "@/lib/utils";
import type { UserLanguage } from "@/app/(app)/users/[id]/languages/use-user-languages-data";

export interface LanguageCardProps {
    language: UserLanguage;
    selected: boolean;
    selectable: boolean;
    onSelect: (name: string) => void;
    onEdit: (language: UserLanguage) => void;
}

const PROFICIENCY_COLOR: Record<string, string> = {
    A1: "#AB47BC",
    A2: "#29B6F6",
    B1: "#66BB6A",
    B2: "#D4E157",
    C1: "#FFB800",
    C2: "#C63031",
    Native: "#FFFFFF",
};

export function LanguageCard({
                                 language,
                                 selected,
                                 selectable,
                                 onSelect,
                                 onEdit,
                             }: LanguageCardProps) {
    const color = PROFICIENCY_COLOR[language.proficiency] ?? "#9E9E9E";

    function handleClick() {
        if (selectable) {
            onSelect(language.name);
        } else {
            onEdit(language);
        }
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            className={cn(
                "flex cursor-pointer items-center gap-18 text-left transition-opacity hover:bg-muted-foreground/10 p-[12px] rounded-full",
                selected && "opacity-100",
                !selected && selectable && "opacity-50"
            )}
        >
          <span
              className={cn(
                  "text-m font-medium",
                  language.proficiency === "Native" ? "text-foreground" : ""
              )}
              style={language.proficiency === "Native" ? undefined : { color }}
          >
            {language.proficiency}
          </span>
          <span
              className="text-m font-normal text-muted-foreground"
          >
            {language.name}
          </span>
        </button>
    );
}