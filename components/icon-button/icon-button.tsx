"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconButtonProps
    extends React.ComponentProps<"button"> {}

export function IconButton({ className, ...props }: IconButtonProps) {
    return (
        <button
            type="button"
            className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2",
                "text-muted-foreground hover:text-foreground",
                "cursor-pointer",
                className
            )}
            {...props}
        />
    );
}