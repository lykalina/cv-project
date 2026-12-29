"use client";

import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Plus, Trash2 } from "lucide-react";
import { LanguageCard } from "@/components/language-card/language-card";
import { LanguageDialog } from "@/components/language-dialog/language-dialog";
import { ActionButton } from "@/components/action-button/action-button";
import { IconTextButton } from "@/components/icon-text-button/icon-text-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useUserLanguagesData, type UserLanguage } from "./use-user-languages-data";
import { useAddLanguage } from "./use-add-language";
import { useUpdateLanguage } from "./use-update-language";
import { useDeleteLanguage } from "./use-delete-language";
import { useLanguageDialog } from "@/components/language-dialog/use-language-dialog";
import { useLanguageSelection } from "./use-language-selection";
import { useCanEdit } from "@/lib/hooks/use-can-edit";

const PROFICIENCY_VALUES = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"] as const;

export default function UserLanguagesPage() {
    const { t } = useTranslation();
    const params = useParams<{ id: string }>();
    const userId = params.id;

    const { userLanguages, allLanguages, isOwn, loading, error, refetch } =
        useUserLanguagesData(userId);

    const { canEdit } = useCanEdit(isOwn);

    const { handleAdd, loading: addLoading, error: addError } = useAddLanguage(userId);
    const { handleUpdate, loading: updateLoading, error: updateError } = useUpdateLanguage(userId);
    const { handleDelete, loading: deleteLoading, error: deleteError } = useDeleteLanguage(userId);

    const dialog = useLanguageDialog();
    const selection = useLanguageSelection();

    const mutationLoading = addLoading || updateLoading || deleteLoading;
    const mutationError = addError ?? updateError ?? deleteError;

    const existingNames = new Set(userLanguages.map((l) => l.name));

    const languageOptions = allLanguages
        .filter((l) => !existingNames.has(l.name))
        .map((l) => ({
            value: l.name,
            label: l.native_name || l.name,
        }));

    const proficiencyOptions = PROFICIENCY_VALUES.map((p) => ({ value: p, label: p }));

    function openUpdate(language: UserLanguage) {
        if (!canEdit || selection.removeMode) return;
        dialog.openUpdate(language.name, language.proficiency);
    }

    async function submitDialog(name: string, proficiency: string) {
        if (dialog.state.mode === "add") {
            await handleAdd(name, proficiency);
        } else {
            await handleUpdate(name, proficiency);
        }
        await refetch();
        dialog.close();
    }

    async function confirmRemove() {
        for (const name of selection.selectedNames) {
            await handleDelete(name);
        }
        await refetch();
        selection.clearSelection();
    }

    if (loading) return <div className="px-6">{t("user.loading")}</div>;
    if (error) return <div className="px-6">{t("user.error")}: {error.message}</div>;

    return (
        <div className="mx-auto w-full max-w-[900px] px-6 pb-10">
            {mutationError && (
                <Alert variant="destructive" className="mb-4">
                    <AlertDescription>{mutationError}</AlertDescription>
                </Alert>
            )}

            {userLanguages.length === 0 && (
                <p className="text-muted-foreground">{t("languages.empty")}</p>
            )}

            <div className="flex flex-wrap gap-x-8 gap-y-4">
                {userLanguages.map((language) => (
                    <LanguageCard
                        key={language.id}
                        language={language}
                        selected={selection.selectedNames.includes(language.name)}
                        selectable={selection.removeMode}
                        onSelect={selection.toggleSelect}
                        onEdit={openUpdate}
                    />
                ))}
            </div>

            {canEdit && (
                <div className="mt-8 flex items-center justify-end gap-6">
                    {!selection.removeMode ? (
                        <>
                            <IconTextButton
                                onClick={dialog.openAdd}
                                icon={<Plus className="size-4" />}
                            >
                                {t("languages.add-language").toUpperCase()}
                            </IconTextButton>
                            <IconTextButton
                                kind="danger"
                                onClick={selection.startRemoveMode}
                                icon={<Trash2 className="size-4" />}
                            >
                                {t("languages.remove-languages").toUpperCase()}
                            </IconTextButton>
                        </>
                    ) : (
                        <>
                            <ActionButton kind="ghost" type="button" onClick={selection.cancelRemoveMode}>
                                {t("languages.cancel").toUpperCase()}
                            </ActionButton>
                            <ActionButton
                                type="button"
                                onClick={confirmRemove}
                                disabled={selection.selectedNames.length === 0 || mutationLoading}
                            >
                                {t("languages.delete").toUpperCase()} ({selection.selectedNames.length})
                            </ActionButton>
                        </>
                    )}
                </div>
            )}

            <LanguageDialog
                state={dialog.state}
                languageOptions={languageOptions}
                proficiencyOptions={proficiencyOptions}
                loading={mutationLoading}
                onClose={dialog.close}
                onSubmit={submitDialog}
            />
        </div>
    );
}