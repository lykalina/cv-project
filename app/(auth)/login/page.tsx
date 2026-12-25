"use client";

import { AuthForm } from "@/components/auth-form/auth-form";
import { useLoginForm } from "./use-login-form";

export default function LoginPage() {
    const {
        form,
        handleSubmit,
        handleForgotPassword,
        loading,
        error,
        fields,
        titleKey,
        subtitleKey,
        submitLabelKey,
        secondaryLabelKey,
    } = useLoginForm();

    return (
        <AuthForm
            titleKey={titleKey}
            subtitleKey={subtitleKey}
            fields={fields}
            submitLabelKey={submitLabelKey}
            secondaryLabelKey={secondaryLabelKey}
            loading={loading}
            error={error}
            register={form.register}
            errors={form.formState.errors}
            onSubmit={handleSubmit}
            onSecondary={handleForgotPassword}
        />
    );
}