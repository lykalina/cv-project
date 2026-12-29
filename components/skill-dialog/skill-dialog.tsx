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
import { useSkillForm } from "./use-skill-form";
import type { SkillDialogState } from "./use-skill-dialog";

export interface SkillOption {
    value: string;
    label: string;
    categoryId: string;
}

export interface MasteryOption {
    value: string;
    label: string;
}

export interface SkillDialogProps {
    state: SkillDialogState;
    skillOptions: SkillOption[];
    masteryOptions: MasteryOption[];
    loading: boolean;
    onClose: () => void;
    onSubmit: (name: string, categoryId: string, mastery: string) => void;
}

export function SkillDialog({
                                state,
                                skillOptions,
                                masteryOptions,
                                loading,
                                onClose,
                                onSubmit,
                            }: SkillDialogProps) {
    const { t } = useTranslation();

    function submitExternal(name: string, mastery: string) {
        const option = skillOptions.find((o) => o.value === name);
        const categoryId = option?.categoryId ?? state.initialCategoryId;
        onSubmit(name, categoryId, mastery);
    }

    const { form, handleSubmit } = useSkillForm(
        state.initialName,
        state.initialMastery,
        submitExternal
    );

    const {
        setValue,
        watch,
        formState: { errors },
    } = form;

    function changeSkill(value: string) {
        setValue("name", value, { shouldValidate: true });
    }

    function changeMastery(value: string) {
        setValue("mastery", value, { shouldValidate: true });
    }

    return (
        <Dialog open={state.open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {state.mode === "add" ? t("skills.add-title") : t("skills.update-title")}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="w-full" noValidate>
                    <FieldGroup className="gap-6">
                        <Field className="w-full">
                            <FloatingSelect
                                id="skill-dialog-name"
                                label={t("skills.skill")}
                                options={skillOptions}
                                value={watch("name")}
                                onValueChange={changeSkill}
                                disabled={state.mode === "update"}
                            />
                            {errors.name && (
                                <FieldError>{t(`errors.${errors.name.message}`)}</FieldError>
                            )}
                        </Field>

                        <Field className="w-full">
                            <FloatingSelect
                                id="skill-dialog-mastery"
                                label={t("skills.mastery")}
                                options={masteryOptions}
                                value={watch("mastery")}
                                onValueChange={changeMastery}
                            />
                            {errors.mastery && (
                                <FieldError>{t(`errors.${errors.mastery.message}`)}</FieldError>
                            )}
                        </Field>

                        <div className="flex gap-4">
                            <ActionButton kind="ghost" type="button" onClick={onClose} className="flex-1">
                                {t("skills.cancel").toUpperCase()}
                            </ActionButton>
                            <ActionButton type="submit" disabled={loading} className="flex-1">
                                {loading ? "..." : t("skills.confirm").toUpperCase()}
                            </ActionButton>
                        </div>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    );
}