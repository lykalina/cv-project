import { Sidebar } from "@/components/app-sidebar/sidebar";
import { MobileNav } from "@/components/app-sidebar/mobile-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <Sidebar />
            <main className="flex-1 overflow-y-auto pb-[72px] md:pb-0">
                {children}
            </main>
            <MobileNav />
        </div>
    );
}