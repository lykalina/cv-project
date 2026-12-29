"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const iconTextButtonVariants = cva(
    "flex cursor-pointer items-center gap-2 text-sm transition-colors",
    {
        variants: {
            kind: {
                muted:
                    "text-muted-foreground hover:text-foreground",
                danger:
                    "text-(--input-focus) hover:opacity-80",
            },
        },
        defaultVariants: {
            kind: "muted",
        },
    }
);

export interface IconTextButtonProps
    extends React.ComponentProps<"button">,
        VariantProps<typeof iconTextButtonVariants> {
    icon: React.ReactNode;
}

export function IconTextButton({
                                   icon,
                                   kind,
                                   className,
                                   children,
                                   ...props
                               }: IconTextButtonProps) {
    return (
        <button
            type="button"
            className={cn(iconTextButtonVariants({ kind }), className)}
            {...props}
        >
            {icon}
            <span>{children}</span>
        </button>
    );
}