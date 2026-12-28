"use client";

import * as React from "react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface FloatingSelectOption {
    value: string;
    label: string;
}

export interface FloatingSelectProps {
    label: string;
    options: FloatingSelectOption[];
    value?: string;
    onValueChange?: (value: string) => void;
    id?: string;
    className?: string;
    placeholder?: string;
}

export function FloatingSelect({
                                   label,
                                   options,
                                   value,
                                   onValueChange,
                                   id,
                                   className,
                                   placeholder = " ",
                               }: FloatingSelectProps) {
    const selectId = id ?? React.useId();
    const hasValue = value !== undefined && value !== "";
    const selectedOption = options.find((o) => o.value === value);

    function handleValueChange(nextValue: string | null) {
        if (nextValue !== null) {
            onValueChange?.(nextValue);
        }
    }

    return (
        <div className="relative">
            <Select value={value} onValueChange={handleValueChange}>
                <SelectTrigger
                    id={selectId}
                    className={cn(
                        "peer h-[48px] w-full px-3 pb-1 cursor-pointer",
                        "border-input focus-visible:border-(--input-focus)",
                        "focus-visible:ring-0 focus-visible:outline-none",
                        "rounded-none",
                        className
                    )}
                >
                    <SelectValue placeholder={placeholder}>
                        {selectedOption?.label}
                    </SelectValue>
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {options.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="cursor-pointer">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            <label
                htmlFor={selectId}
                className={cn(
                    "pointer-events-none absolute left-2.5 z-10",
                    "text-base text-muted-foreground transition-all duration-150",
                    "top-1/2 -translate-y-1/2",
                    hasValue && "-top-2 translate-y-0 text-xs bg-background px-1",
                    "peer-focus:-top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:bg-background peer-focus:px-1",
                    "peer-data-[state=open]:-top-2 peer-data-[state=open]:translate-y-0 peer-data-[state=open]:text-xs peer-data-[state=open]:bg-background peer-data-[state=open]:px-1",
                    "peer-focus:text-(--input-focus)"
                )}
            >
                {label}
            </label>
        </div>
    );
}