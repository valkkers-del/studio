
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Calculator, 
  FileCheck, 
  BrainCircuit, 
  ShieldCheck, 
  History,
  TreeDeciduous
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
    title: "Início",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Simulador de Valores",
    href: "/simulator",
    icon: Calculator,
  },
  {
    title: "Governança AI",
    href: "/governance",
    icon: BrainCircuit,
  },
  {
    title: "Conformidade",
    href: "/compliance",
    icon: FileCheck,
  },
  {
    title: "Repositório Seguro",
    href: "/repository",
    icon: ShieldCheck,
  },
  {
    title: "Logs",
    href: "/logs",
    icon: History,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-20 flex items-center justify-center border-b border-sidebar-border px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg">
            <TreeDeciduous className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-xl font-black text-white tracking-tighter">VLS Systems</span>
            <span className="text-[10px] text-white/50 font-bold uppercase tracking-widest">Audit & AI</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 px-4 mt-4 uppercase text-[10px] font-black tracking-widest">Módulos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.title}
                    className="h-12"
                  >
                    <Link href={item.href} className="flex items-center gap-3 px-4">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.title}</span>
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
