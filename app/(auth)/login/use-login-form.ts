"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";

import type { AuthFieldConfig } from "@/components/auth-form/types";
import {useAuth} from "@/components/auth-form/use-auth";

const schema = z.object({
    email: z.string().min(1, "required").email("email"),
    password: z.string().min(1, "required"),
});

type LoginFormValues = z.infer<typeof schema>;

export const loginFields: AuthFieldConfig[] = [
    { name: "email", labelKey: "auth.email", type: "email", autoComplete: "email" },
    {
        name: "password",
        labelKey: "auth.password",
        type: "password",
        autoComplete: "current-password",
        withPasswordToggle: true,
    },
];

export function useLoginForm() {
    const router = useRouter();
    const { login, loading, error } = useAuth();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "", password: "" },
        mode: "onSubmit",
    });

    async function submit(values: LoginFormValues) {
        await login({ email: values.email, password_hash: values.password });
    }

    const handleSubmit = form.handleSubmit(submit);

    function handleForgotPassword() {
        router.push("/forgot-password");
    }

    return {
        form,
        handleSubmit,
        handleForgotPassword,
        loading,
        error,
        fields: loginFields,
        titleKey: "auth.title-login",
        subtitleKey: "auth.subtitle-login",
        submitLabelKey: "auth.button-login",
        secondaryLabelKey: "auth.forget-login",
    };
}