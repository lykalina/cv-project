"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const actionButtonVariants = cva(
    "rounded-full w-[220px] h-[48px] cursor-pointer disabled:cursor-not-allowed",
    {
        variants: {
            kind: {
                primary:
                    "bg-(--button) hover:bg-(--button-hover) shadow-[0_4px_8px_-4px_rgba(0,0,0,0.25)] text-white hover:text-white disabled:bg-black/12 disabled:text-white/60 disabled:shadow-none disabled:hover:bg-black/12",
                ghost:
                    "bg-transparent hover:bg-muted text-[#767676] hover:text-[#767676] shadow-none",
            },
        },
        defaultVariants: {
            kind: "primary",
        },
    }
);

type ButtonProps = React.ComponentProps<typeof Button>;

export interface ActionButtonProps
    extends Omit<ButtonProps, "variant">,
        VariantProps<typeof actionButtonVariants> {}

export function ActionButton({
                                 kind,
                                 className,
                                 ...props
                             }: ActionButtonProps) {
    return (
        <Button
            variant="ghost"
            className={cn(actionButtonVariants({ kind }), className)}
            {...props}
        />
    );
}