
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  FileCheck, 
  BrainCircuit, 
  History, 
  Map, 
  ShieldCheck, 
  Scaling,
  Landmark,
  TreeDeciduous,
  FileSearch
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const navItems = [
  {
    title: "Painel Geral",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Conformidade (CAR/ITR)",
    href: "/compliance",
    icon: FileCheck,
  },
  {
    title: "Inteligência de Preços",
    href: "/pricing",
    icon: Scaling,
  },
  {
    title: "Governança AI",
    href: "/governance",
    icon: BrainCircuit,
  },
  {
    title: "Repositório Seguro",
    href: "/repository",
    icon: ShieldCheck,
  },
  {
    title: "Logs de Auditoria",
    href: "/logs",
    icon: History,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16 flex items-center justify-center border-b border-sidebar-border px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <TreeDeciduous className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight group-data-[collapsible=icon]:hidden">
            VLS Systems
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 px-4">Menu Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
