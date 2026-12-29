"use client";

import { AuthForm } from "@/components/auth-form/auth-form";
import { useForgotForm } from "./use-forgot-form";

export default function ForgotPasswordPage() {
    const {
        form,
        handleSubmit,
        handleCancel,
        loading,
        error,
        fields,
        titleKey,
        subtitleKey,
        submitLabelKey,
        secondaryLabelKey,
    } = useForgotForm();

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
            onSecondary={handleCancel}
        />
    );
}