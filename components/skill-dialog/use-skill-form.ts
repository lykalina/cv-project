"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
    name: z.string().min(1, "required"),
    mastery: z.string().min(1, "required"),
});

export type SkillFormValues = z.infer<typeof schema>;

export function useSkillForm(
    initialName: string,
    initialMastery: string,
    onSubmitExternal: (name: string, mastery: string) => void
) {
    const form = useForm<SkillFormValues>({
        resolver: zodResolver(schema),
        defaultValues: { name: initialName, mastery: initialMastery },
        mode: "onSubmit",
    });

    useEffect(() => {
        form.reset({ name: initialName, mastery: initialMastery });
    }, [initialName, initialMastery, form]);

    async function submit(values: SkillFormValues) {
        await onSubmitExternal(values.name, values.mastery);
    }

    const handleSubmit = form.handleSubmit(submit);

    return { form, handleSubmit };
}