"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
    name: z.string().min(1, "required"),
    proficiency: z.string().min(1, "required"),
});

export type LanguageFormValues = z.infer<typeof schema>;

export function useLanguageForm(
    initialName: string,
    initialProficiency: string,
    onSubmitExternal: (name: string, proficiency: string) => void
) {
    const form = useForm<LanguageFormValues>({
        resolver: zodResolver(schema),
        defaultValues: { name: initialName, proficiency: initialProficiency },
        mode: "onSubmit",
    });

    useEffect(() => {
        form.reset({ name: initialName, proficiency: initialProficiency });
    }, [initialName, initialProficiency, form]);

    async function submit(values: LanguageFormValues) {
        await onSubmitExternal(values.name, values.proficiency);
    }

    const handleSubmit = form.handleSubmit(submit);

    return { form, handleSubmit };
}