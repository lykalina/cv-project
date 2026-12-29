"use client";

import { useTranslation } from "react-i18next";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { FloatingSelect } from "@/components/floating-select/floating-select";
import { ActionButton } from "@/components/action-button/action-button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { useLanguageForm } from "./use-language-form";
import type { LanguageDialogState } from "./use-language-dialog";

export interface LanguageOption {
    value: string;
    label: string;
}

export interface ProficiencyOption {
    value: string;
    label: string;
}

export interface LanguageDialogProps {
    state: LanguageDialogState;
    languageOptions: LanguageOption[];
    proficiencyOptions: ProficiencyOption[];
    loading: boolean;
    onClose: () => void;
    onSubmit: (name: string, proficiency: string) => void;
}

export function LanguageDialog({
                                   state,
                                   languageOptions,
                                   proficiencyOptions,
                                   loading,
                                   onClose,
                                   onSubmit,
                               }: LanguageDialogProps) {
    const { t } = useTranslation();

    function submitExternal(name: string, proficiency: string) {
        onSubmit(name, proficiency);
    }

    const { form, handleSubmit } = useLanguageForm(
        state.initialName,
        state.initialProficiency,
        submitExternal
    );

    const {
        setValue,
        watch,
        formState: { errors },
    } = form;

    function changeLanguage(value: string) {
        setValue("name", value, { shouldValidate: true });
    }

    function changeProficiency(value: string) {
        setValue("proficiency", value, { shouldValidate: true });
    }

    return (
        <Dialog open={state.open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {state.mode === "add" ? t("languages.add-title") : t("languages.update-title")}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="w-full" noValidate>
                    <FieldGroup className="gap-6">
                        <Field className="w-full">
                            <FloatingSelect
                                id="language-dialog-name"
                                label={t("languages.language")}
                                options={languageOptions}
                                value={watch("name")}
                                onValueChange={changeLanguage}
                                disabled={state.mode === "update"}
                            />
                            {errors.name && (
                                <FieldError>{t(`errors.${errors.name.message}`)}</FieldError>
                            )}
                        </Field>

                        <Field className="w-full">
                            <FloatingSelect
                                id="language-dialog-proficiency"
                                label={t("languages.proficiency")}
                                options={proficiencyOptions}
                                value={watch("proficiency")}
                                onValueChange={changeProficiency}
                            />
                            {errors.proficiency && (
                                <FieldError>{t(`errors.${errors.proficiency.message}`)}</FieldError>
                            )}
                        </Field>

                        <div className="flex gap-4">
                            <ActionButton kind="ghost" type="button" onClick={onClose} className="flex-1">
                                {t("languages.cancel").toUpperCase()}
                            </ActionButton>
                            <ActionButton type="submit" disabled={loading} className="flex-1">
                                {loading ? "..." : t("languages.confirm").toUpperCase()}
                            </ActionButton>
                        </div>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    );
}