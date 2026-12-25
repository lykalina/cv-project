"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import type { AuthFieldConfig } from "@/components/auth-form/types";
import {useRegister} from "@/components/auth-form/use-register";

const schema = z.object({
    email: z.string().min(1, "required").email("email"),
    password: z.string().min(1, "required"),
});

type RegisterFormValues = z.infer<typeof schema>;

export const registerFields: AuthFieldConfig[] = [
    { name: "email", labelKey: "auth.email", type: "email", autoComplete: "email" },
    {
        name: "password",
        labelKey: "auth.password",
        type: "password",
        autoComplete: "new-password",
        withPasswordToggle: true,
    },
];

export function useRegisterForm() {
    const router = useRouter();
    const { register, loading, error } = useRegister();

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "", password: "" },
        mode: "onSubmit",
    });

    async function submit(values: RegisterFormValues) {
        await register({ email: values.email, password_hash: values.password });
    }

    const handleSubmit = form.handleSubmit(submit);

    function handleHaveAccount() {
        router.push("/login");
    }

    return {
        form,
        handleSubmit,
        handleHaveAccount,
        loading,
        error,
        fields: registerFields,
        titleKey: "auth.title-register",
        subtitleKey: "auth.subtitle-register",
        submitLabelKey: "auth.button-register",
        secondaryLabelKey: "auth.have-account",
    };
}