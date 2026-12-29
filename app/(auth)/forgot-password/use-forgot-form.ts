"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import type { AuthFieldConfig } from "@/components/auth-form/types";
import {useForgotPassword} from "@/components/auth-form/use-forgot-password";

const schema = z.object({
    email: z.string().min(1, "required").email("email"),
});

type ForgotFormValues = z.infer<typeof schema>;

export const forgotFields: AuthFieldConfig[] = [
    { name: "email", labelKey: "auth.email", type: "email", autoComplete: "email" },
];

export function useForgotForm() {
    const router = useRouter();
    const { forgotPassword, loading, error } = useForgotPassword();

    const form = useForm<ForgotFormValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "" },
        mode: "onSubmit",
    });

    async function submit(values: ForgotFormValues) {
        await forgotPassword({ email: values.email });
    }

    const handleSubmit = form.handleSubmit(submit);

    function handleCancel() {
        router.push("/login");
    }

    return {
        form,
        handleSubmit,
        handleCancel,
        loading,
        error,
        fields: forgotFields,
        titleKey: "auth.title-forgot",
        subtitleKey: "auth.subtitle-forgot",
        submitLabelKey: "auth.button-reset",
        secondaryLabelKey: "auth.cancel",
    };
}