"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@apollo/client/react";
import {
    UpdateProfileDocument,
    UpdateUserDocument,
} from "@/src/__generated__/graphql";

const schema = z.object({
    first_name: z.string().min(1, "required"),
    last_name: z.string().min(1, "required"),
    department_id: z.string(),
    position_id: z.string(),
});

export type ProfileFormValues = z.infer<typeof schema>;

export interface UpdateProfileDefaults {
    first_name: string;
    last_name: string;
    department_id: string;
    position_id: string;
}

export function useUpdateProfile(userId: string, defaults: UpdateProfileDefaults) {
    const [updateProfile, { loading: profileLoading, error: profileError }] =
        useMutation(UpdateProfileDocument);

    const [updateUser, { loading: userLoading, error: userError }] =
        useMutation(UpdateUserDocument);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(schema),
        defaultValues: defaults,
        mode: "onSubmit",
    });

    async function submit(values: ProfileFormValues) {
        await updateProfile({
            variables: {
                userId,
                first_name: values.first_name,
                last_name: values.last_name,
            },
        });

        await updateUser({
            variables: {
                userId,
                department_id: values.department_id || null,
                position_id: values.position_id || null,
            },
        });
    }

    const handleSubmit = form.handleSubmit(submit);

    return {
        form,
        handleSubmit,
        loading: profileLoading || userLoading,
        error: profileError?.message ?? userError?.message ?? null,
        isDirty: form.formState.isDirty,
    };
}