"use client";

import { useTranslation } from "react-i18next";
import { Eye, EyeOff } from "lucide-react";
import { Field, FieldGroup, FieldError } from "@/components/ui/field";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FloatingInput } from "@/components/floating-input/floating-input";
import { ActionButton } from "@/components/action-button/action-button";
import { IconButton } from "@/components/icon-button/icon-button";
import { usePasswordVisibility } from "@/components/icon-button/use-password-visibility";
import type { AuthFieldConfig } from "./types";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

export interface AuthFormProps {
    titleKey: string;
    subtitleKey: string;
    fields: AuthFieldConfig[];
    submitLabelKey: string;
    secondaryLabelKey?: string;
    loading: boolean;
    error: string | null;
    register: UseFormRegister<any>;
    errors: FieldErrors<any>;
    onSubmit: React.FormEventHandler<HTMLFormElement>;
    onSecondary?: () => void;
    submitDisabled?: boolean;
}

export function AuthForm({
                             titleKey,
                             subtitleKey,
                             fields,
                             submitLabelKey,
                             secondaryLabelKey,
                             loading,
                             error,
                             register,
                             errors,
                             onSubmit,
                             onSecondary,
                             submitDisabled,
                         }: AuthFormProps) {
    const { t } = useTranslation();
    const { showPassword, togglePassword } = usePasswordVisibility();

    return (
        <form onSubmit={onSubmit} className="w-full" noValidate>
            <FieldGroup className="gap-0 flex flex-col items-center">
                <div className="text-center mb-[40px]">
                    <h1 className="text-[34px] leading-[42px] mb-[25px]">
                        {t(titleKey)}
                    </h1>
                    <p className="text-[16px] leading-[24px]">{t(subtitleKey)}</p>
                </div>

                {error && (
                    <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {fields.map((field) => {
                    const fieldError = errors[field.name]?.message as string | undefined;

                    return (
                        <Field key={field.name} className={field.name === "email" ? "mb-[20px]" : undefined}>
                            <div className="relative">
                                <FloatingInput
                                    id={`${field.name}-input`}
                                    type={
                                        field.withPasswordToggle
                                            ? showPassword
                                                ? "text"
                                                : "password"
                                            : field.type
                                    }
                                    label={t(field.labelKey)}
                                    autoComplete={field.autoComplete}
                                    aria-invalid={!!fieldError}
                                    {...register(field.name)}
                                />
                                {field.withPasswordToggle && (
                                    <IconButton
                                        onClick={togglePassword}
                                        aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="size-4" />
                                        ) : (
                                            <Eye className="size-4" />
                                        )}
                                    </IconButton>
                                )}
                            </div>
                            {fieldError && (
                                <FieldError>{t(`errors.${fieldError}`)}</FieldError>
                            )}
                        </Field>
                    );
                })}

                <ActionButton
                    type="submit"
                    disabled={loading || submitDisabled}
                    className="mt-[60px] mb-[8px]"
                >
                    {loading ? "..." : t(submitLabelKey).toUpperCase()}
                </ActionButton>

                {secondaryLabelKey && onSecondary && (
                    <ActionButton kind="ghost" onClick={onSecondary}>
                        {t(secondaryLabelKey).toUpperCase()}
                    </ActionButton>
                )}
            </FieldGroup>
        </form>
    );
}