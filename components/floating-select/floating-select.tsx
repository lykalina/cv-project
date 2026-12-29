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
    disabled?: boolean;
}

export function FloatingSelect({
                                   label,
                                   options,
                                   value,
                                   onValueChange,
                                   id,
                                   className,
                                   placeholder = " ",
                                   disabled,
                               }: FloatingSelectProps) {
    const selectId = id ?? React.useId();
    const selectedOption = options.find((o) => o.value === value);

    function handleValueChange(nextValue: string | null) {
        if (nextValue !== null) {
            onValueChange?.(nextValue);
        }
    }

    return (
        <div className="relative">
            <Select value={value} onValueChange={handleValueChange} disabled={disabled}>
                <SelectTrigger
                    id={selectId}
                    className={cn(
                        "peer h-[48px] w-full px-3 pb-1",
                        "border-input focus-visible:border-(--input-focus)",
                        "focus-visible:ring-0 focus-visible:outline-none",
                        "focus:bg-transparent data-[state=open]:bg-transparent hover:bg-transparent",
                        "rounded-none",
                        className
                    )}
                >
                    <SelectValue placeholder={placeholder}>{selectedOption?.label}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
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
                    "text-xs bg-background px-1",
                    "-top-2 translate-y-0",
                    "text-muted-foreground transition-colors",
                    "peer-focus:text-(--input-focus) bg-transparent"
                )}
            >
                {label}
            </label>
        </div>
    );
}