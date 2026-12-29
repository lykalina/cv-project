export const instant = false;

import {TabConfig} from "@/components/auth-tabs/use-tabs";
import {AppTabs} from "@/components/auth-tabs/app-tabs";

export default async function UserLayout({
                                             children,
                                             params,
                                         }: {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const tabs: TabConfig[] = [
        { value: "profile", labelKey: "user.tabs.profile", href: `/users/${id}/profile` },
        { value: "skills", labelKey: "user.tabs.skills", href: `/users/${id}/skills` },
        { value: "languages", labelKey: "user.tabs.languages", href: `/users/${id}/languages` },
    ];

    return (
        <div className="flex flex-col gap-8 px-[24px]">
            <AppTabs tabs={tabs} />
            {children}
        </div>
    );
}