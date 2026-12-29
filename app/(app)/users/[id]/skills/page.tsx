"use client";

import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Plus, Trash2 } from "lucide-react";
import { SkillCard } from "@/components/skill-card/skill-card";
import { SkillDialog } from "@/components/skill-dialog/skill-dialog";
import { ActionButton } from "@/components/action-button/action-button";
import { IconTextButton } from "@/components/icon-text-button/icon-text-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useUserSkillsData, type UserSkill } from "./use-user-skills-data";
import { useAddSkill } from "./use-add-skill";
import { useUpdateSkill } from "./use-update-skill";
import { useDeleteSkill } from "./use-delete-skill";
import { useSkillDialog } from "@/components/skill-dialog/use-skill-dialog";
import { useSkillSelection } from "./use-skill-selection";
import { useCanEdit } from "@/lib/hooks/use-can-edit";

const MASTERY_VALUES = ["Novice", "Advanced", "Competent", "Expert", "Master"] as const;

export default function UserSkillsPage() {
    const { t } = useTranslation();
    const params = useParams<{ id: string }>();
    const userId = params.id;

    const { groups, allSkills, userSkills, isOwn, loading, error, refetch } =
        useUserSkillsData(userId);

    const { canEdit } = useCanEdit(isOwn);

    const { handleAdd, loading: addLoading, error: addError } = useAddSkill(userId);
    const { handleUpdate, loading: updateLoading, error: updateError } = useUpdateSkill(userId);
    const { handleDelete, loading: deleteLoading, error: deleteError } = useDeleteSkill(userId);

    const dialog = useSkillDialog();
    const selection = useSkillSelection();

    const mutationLoading = addLoading || updateLoading || deleteLoading;
    const mutationError = addError ?? updateError ?? deleteError;

    const existingNames = new Set(userSkills.map((s) => s.name));

    const skillOptions = allSkills
        .filter((s) => !existingNames.has(s.name))
        .map((s) => ({
            value: s.name,
            label: s.name,
            categoryId: s.category.id,
        }));

    const masteryOptions = MASTERY_VALUES.map((m) => ({ value: m, label: m }));

    function openUpdate(skill: UserSkill) {
        if (!canEdit || selection.removeMode) return;
        dialog.openUpdate(skill.name, skill.mastery, skill.categoryId);
    }

    async function submitDialog(name: string, categoryId: string, mastery: string) {
        if (dialog.state.mode === "add") {
            await handleAdd(name, categoryId, mastery);
        } else {
            await handleUpdate(name, categoryId, mastery);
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

            {groups.length === 0 && (
                <p className="text-muted-foreground">{t("skills.empty")}</p>
            )}

            {groups.map((group) => (
                <div key={group.categoryName} className="mb-8">
                    <h2 className="mb-4 text-lg font-medium">{group.categoryName}</h2>
                    <div className="flex flex-wrap gap-x-8 gap-y-4">
                        {group.items.map((skill) => (
                            <SkillCard
                                key={skill.id}
                                skill={skill}
                                selected={selection.selectedNames.includes(skill.name)}
                                selectable={selection.removeMode}
                                onSelect={selection.toggleSelect}
                                onEdit={openUpdate}
                            />
                        ))}
                    </div>
                </div>
            ))}

            {canEdit && (
                <div className="mt-8 flex items-center justify-end gap-6">
                    {!selection.removeMode ? (
                        <>
                            <IconTextButton
                                onClick={dialog.openAdd}
                                icon={<Plus className="size-4" />}
                            >
                                {t("skills.add-skill").toUpperCase()}
                            </IconTextButton>
                            <IconTextButton
                                kind="danger"
                                onClick={selection.startRemoveMode}
                                icon={<Trash2 className="size-4" />}
                            >
                                {t("skills.remove-skills").toUpperCase()}
                            </IconTextButton>
                        </>
                    ) : (
                        <>
                            <ActionButton kind="ghost" type="button" onClick={selection.cancelRemoveMode}>
                                {t("skills.cancel").toUpperCase()}
                            </ActionButton>
                            <ActionButton
                                type="button"
                                onClick={confirmRemove}
                                disabled={selection.selectedNames.length === 0 || mutationLoading}
                            >
                                {t("skills.delete").toUpperCase()} ({selection.selectedNames.length})
                            </ActionButton>
                        </>
                    )}
                </div>
            )}

            <SkillDialog
                state={dialog.state}
                skillOptions={skillOptions}
                masteryOptions={masteryOptions}
                loading={mutationLoading}
                onClose={dialog.close}
                onSubmit={submitDialog}
            />
        </div>
    );
}