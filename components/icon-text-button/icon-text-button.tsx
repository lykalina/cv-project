"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconTextButtonProps
    extends React.ComponentProps<"button"> {
    icon: React.ReactNode;
    children: React.ReactNode;
}

export function IconTextButton({
                                   icon,
                                   children,
                                   className,
                                   ...props
                               }: IconTextButtonProps) {
    return (
        <button
            type="button"
            className={cn(
                "flex items-center gap-1.5 rounded-full py-1.5 pr-2 text-sm",
                "text-muted-foreground hover:text-foreground hover:bg-muted",
                "transition-colors cursor-pointer",
                className
            )}
            {...props}
        >
            {icon}
            <span>{children}</span>
        </button>
    );
}