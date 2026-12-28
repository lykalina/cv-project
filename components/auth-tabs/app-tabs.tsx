"use client";

import { useTranslation } from "react-i18next";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {TabConfig, useTabs} from "@/components/auth-tabs/use-tabs";


export interface AppTabsProps {
    tabs: TabConfig[];
    className?: string;
}

export function AppTabs({ tabs, className }: AppTabsProps) {
    const { t } = useTranslation();
    const { activeTab, onValueChange } = useTabs(tabs);

    return (
        <Tabs value={activeTab} onValueChange={onValueChange} className={className}>
            <TabsList variant="line">
                {tabs.map((tab) => (
                    <TabsTrigger key={tab.value} value={tab.value}>
                        {t(tab.labelKey).toUpperCase()}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}