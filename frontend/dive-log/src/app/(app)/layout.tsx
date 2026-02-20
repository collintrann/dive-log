import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { UnitsProvider } from "@/lib/units-context"

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <UnitsProvider>
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-14 items-center gap-2 border-b px-4 lg:px-6">
                    <SidebarTrigger className="-ml-1" />
                </header>
                <div className="flex-1 overflow-auto">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
        </UnitsProvider>
    )
}
