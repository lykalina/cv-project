"use client";

import { AuthForm } from "@/components/auth-form/auth-form";
import { useRegisterForm } from "./use-register-form";

export default function RegisterPage() {
    const {
        form,
        handleSubmit,
        handleHaveAccount,
        loading,
        error,
        fields,
        titleKey,
        subtitleKey,
        submitLabelKey,
        secondaryLabelKey,
    } = useRegisterForm();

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
            onSecondary={handleHaveAccount}
        />
    );
}