"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface FloatingInputProps
    extends React.ComponentProps<"input"> {
    label: string;
}

export function FloatingInput({
                                  label,
                                  id,
                                  className,
                                  ...props
                              }: FloatingInputProps) {
    const inputId = id ?? React.useId();

    return (
        <div className="relative">
            <Input
                id={inputId}
                placeholder=" "
                className={cn(
                    "peer h-[48px] px-3 pb-1",
                    "border-input focus-visible:border-(--input-focus)",
                    "focus-visible:ring-0 focus-visible:outline-none",
                    "rounded-none",
                    className
                )}
                {...props}
            />
            <label
                htmlFor={inputId}
                className={cn(
                    "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2",
                    "text-base text-muted-foreground transition-all duration-150",
                    "peer-focus:-top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:bg-background peer-focus:px-1",
                    "peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:bg-background peer-not-placeholder-shown:px-1",
                    "peer-focus:text-(--input-focus)"
                )}
            >
                {label}
            </label>
        </div>
    );
}