"use client";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { UserSkill } from "@/app/(app)/users/[id]/skills/use-user-skills-data";

export interface SkillCardProps {
    skill: UserSkill;
    selected: boolean;
    selectable: boolean;
    onSelect: (name: string) => void;
    onEdit: (skill: UserSkill) => void;
}

const MASTERY_PERCENT: Record<string, number> = {
    Novice: 20,
    Advanced: 40,
    Competent: 60,
    Expert: 80,
    Master: 100,
};

const MASTERY_COLOR: Record<string, string> = {
    Novice: "#AB47BC",
    Advanced: "#29B6F6",
    Competent: "#66BB6A",
    Expert: "#FFB800",
    Master: "#C63031",
};

export function SkillCard({
                              skill,
                              selected,
                              selectable,
                              onSelect,
                              onEdit,
                          }: SkillCardProps) {
    const percent = MASTERY_PERCENT[skill.mastery] ?? 0;
    const color = MASTERY_COLOR[skill.mastery] ?? "#9E9E9E";

    function handleClick() {
        if (selectable) {
            onSelect(skill.name);
        } else {
            onEdit(skill);
        }
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            className={cn(
                "flex cursor-pointer items-center gap-4 text-left transition-opacity p-[12px] w-[284px] hover:bg-muted-foreground/10 rounded-full",
                selected && "opacity-100",
                !selected && selectable && "opacity-50"
            )}
        >
            <Progress
                value={percent}
                className="w-[80px]"
                indicatorStyle={{ backgroundColor: color }}
            />
            <span
                className="text-m text-muted-foreground"
            >
                {skill.name}
            </span>
        </button>
    );
}