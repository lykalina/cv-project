"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { FloatingInput } from "@/components/floating-input/floating-input";
import { FloatingSelect } from "@/components/floating-select/floating-select";
import { ActionButton } from "@/components/action-button/action-button";
import { AvatarUpload } from "@/components/avatar-upload/avatar-upload";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useUserProfilePage } from "./use-user-profile-page";
import { useUpdateProfile } from "./use-update-profile";
import { useAvatarUpload } from "@/components/avatar-upload/use-avatar-upload";
import { useCanEdit } from "@/lib/hooks/use-can-edit";

export function ProfileView({ userId }: { userId: string }) {
    const { t } = useTranslation();

    const {
        user,
        departments,
        positions,
        isOwn,
        loading,
        error,
        refetch,
        fullName,
        firstName,
        lastName,
        avatar,
        email,
        departmentId,
        positionId,
        initials,
        memberSince,
    } = useUserProfilePage(userId);

    const { canEdit } = useCanEdit(isOwn);

    const { pendingAvatar, handleFileChange, resetPendingAvatar } = useAvatarUpload();

    function handleAvatarUploaded() {
        resetPendingAvatar();
        refetch();
    }

    const { form, handleSubmit, loading: updateLoading, error: updateError, isDirty } =
        useUpdateProfile(
            userId,
            {
                first_name: firstName,
                last_name: lastName,
                department_id: departmentId,
                position_id: positionId,
            },
            pendingAvatar,
            handleAvatarUploaded
        );

    const {
        register,
        watch,
        reset,
        formState: { errors },
    } = form;

    useEffect(() => {
        reset({
            first_name: firstName,
            last_name: lastName,
            department_id: departmentId,
            position_id: positionId,
        });
    }, [firstName, lastName, departmentId, positionId, reset]);

    function changeDepartment(value: string) {
        form.setValue("department_id", value, { shouldDirty: true });
    }

    function changePosition(value: string) {
        form.setValue("position_id", value, { shouldDirty: true });
    }

    if (loading) return <div className="px-6">{t("user.loading")}</div>;
    if (error) return <div className="px-6">{t("user.error")}: {error.message}</div>;
    if (!user) return <div className="px-6">{t("user.not-found")}</div>;

    const departmentOptions = departments.map((d) => ({ value: d.id, label: d.name }));
    const positionOptions = positions.map((p) => ({ value: p.id, label: p.name }));

    return (
        <div className="mx-auto flex w-full max-w-[820px] flex-col items-center gap-8 px-6 pb-10">
            <AvatarUpload
                avatar={avatar}
                pendingAvatar={pendingAvatar}
                initials={initials}
                editable={canEdit}
                onFileChange={handleFileChange}
            />

            <div className="text-center">
                <h1 className="text-[28px] leading-[36px]">{fullName}</h1>
                <p className="mt-2 text-[16px] text-muted-foreground">{email}</p>
                {memberSince && (
                    <p className="mt-1 text-[14px] text-muted-foreground">
                        {t("profile.member-since", { date: memberSince })}
                    </p>
                )}
            </div>

            <form onSubmit={handleSubmit} className="w-full" noValidate>
                <FieldGroup className="gap-6">
                    {updateError && (
                        <Alert variant="destructive">
                            <AlertDescription>{updateError}</AlertDescription>
                        </Alert>
                    )}

                    <div className="grid w-full grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                        <Field className="w-full">
                            <FloatingInput
                                id="profile-first-name"
                                label={t("profile.first-name")}
                                disabled={!canEdit}
                                readOnly={!canEdit}
                                aria-invalid={!!errors.first_name}
                                {...register("first_name")}
                            />
                            {errors.first_name && (
                                <FieldError>{t(`errors.${errors.first_name.message}`)}</FieldError>
                            )}
                        </Field>

                        <Field className="w-full">
                            <FloatingInput
                                id="profile-last-name"
                                label={t("profile.last-name")}
                                disabled={!canEdit}
                                readOnly={!canEdit}
                                aria-invalid={!!errors.last_name}
                                {...register("last_name")}
                            />
                            {errors.last_name && (
                                <FieldError>{t(`errors.${errors.last_name.message}`)}</FieldError>
                            )}
                        </Field>

                        <Field className="w-full">
                            <FloatingSelect
                                id="profile-department"
                                label={t("profile.department")}
                                options={departmentOptions}
                                value={watch("department_id")}
                                onValueChange={changeDepartment}
                                disabled={!canEdit}
                            />
                        </Field>

                        <Field className="w-full">
                            <FloatingSelect
                                id="profile-position"
                                label={t("profile.position")}
                                options={positionOptions}
                                value={watch("position_id")}
                                onValueChange={changePosition}
                                disabled={!canEdit}
                            />
                        </Field>

                        {canEdit && (
                            <div className="flex w-full md:col-start-2 md:justify-end">
                                <ActionButton
                                    type="submit"
                                    disabled={updateLoading || !isDirty}
                                    className="w-full"
                                >
                                    {updateLoading ? "..." : t("profile.update").toUpperCase()}
                                </ActionButton>
                            </div>
                        )}
                    </div>
                </FieldGroup>
            </form>
        </div>
    );
}