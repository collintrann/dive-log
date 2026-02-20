"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/ui/sidebar"
import { LayoutDashboard, List, PlusCircle, Calculator, Waves, LogOut } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

const navItems = [
    { title: "dashboard", href: "/dashboard", icon: LayoutDashboard },
    { title: "my dives", href: "/dives", icon: List },
    { title: "log a dive", href: "/dives/new", icon: PlusCircle },
    { title: "dive planner", href: "/planner", icon: Calculator },
]

export function AppSidebar() {
    const router = useRouter()
    const pathname = usePathname()

    const handleLogout = async () => {
        const supabase = createClient()
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.error("Logout error:", error)
            return
        }

        router.push("/")
        router.refresh()
    }

    return (
        <Sidebar className="">
            <SidebarHeader className="px-4 py-4 border-b border-sidebar-border">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary">
                        <Waves className="size-5 text-sidebar-primary-foreground" />
                    </div>
                    <span className="text-lg font-bold text-sidebar-foreground">DiveLog</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={
                                            item.href === "/dashboard"
                                                ? pathname === "/dashboard"
                                                : pathname.startsWith(item.href)
                                        }
                                    >
                                        <Link href={item.href}>
                                            <item.icon className="h-4 w-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t border-sidebar-border">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4 mr-2" />
                    log out
                </Button>
            </SidebarFooter>
        </Sidebar>
    )
}
