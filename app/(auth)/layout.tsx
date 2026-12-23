import {AuthTabs} from "@/components/auth-tabs/auth-tabs";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <AuthTabs />
            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-[560px] px-[20px]">
                    {children}
                </div>
            </div>
        </div>
    );
}