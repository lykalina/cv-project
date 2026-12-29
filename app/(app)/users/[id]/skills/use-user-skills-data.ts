"use client";

import { useQuery } from "@apollo/client/react";
import {
    UserDocument,
    SkillsDocument,
    SkillCategoriesDocument,
} from "@/src/__generated__/graphql";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

export interface UserSkill {
    id: string;
    name: string;
    categoryId: string;
    mastery: string;
}

export interface SkillGroup {
    categoryName: string;
    items: UserSkill[];
}

function parseCategoryName(fullName: string): string {
    const match = fullName.match(/\(([^)]+)\)/);
    return match ? match[1].trim() : fullName;
}

export function useUserSkillsData(userId: string) {
    const { userId: currentUserId } = useCurrentUser();

    const {
        data: userData,
        loading: userLoading,
        error: userError,
        refetch,
    } = useQuery(UserDocument, {
        variables: { userId },
        skip: !userId,
        fetchPolicy: "cache-and-network",
    });

    const { data: skillsData } = useQuery(SkillsDocument, {
        fetchPolicy: "cache-first",
    });

    const { data: categoriesData } = useQuery(SkillCategoriesDocument, {
        fetchPolicy: "cache-first",
    });

    const user = userData?.user ?? null;
    const profile = user?.profile ?? null;

    const userSkills: UserSkill[] = (profile?.skills ?? []).map((s) => ({
        id: s.id,
        name: s.name,
        categoryId: s.categoryId,
        mastery: s.mastery,
    }));

    const allSkills = skillsData?.skills ?? [];
    const categories = categoriesData?.skillCategories ?? [];

    const categoryNameById = new Map<string, string>();
    categories.forEach((c) => categoryNameById.set(c.id, parseCategoryName(c.name)));

    const groupsMap = new Map<string, SkillGroup>();
    userSkills.forEach((skill) => {
        const groupName = categoryNameById.get(skill.categoryId) ?? skill.categoryId;
        let group = groupsMap.get(groupName);
        if (!group) {
            group = { categoryName: groupName, items: [] };
            groupsMap.set(groupName, group);
        }
        group.items.push(skill);
    });

    const groups = Array.from(groupsMap.values());
    const isOwn = !!currentUserId && currentUserId === userId;

    return {
        user,
        profile,
        userSkills,
        allSkills,
        categories,
        groups,
        isOwn,
        loading: userLoading,
        error: userError,
        refetch,
    };
}