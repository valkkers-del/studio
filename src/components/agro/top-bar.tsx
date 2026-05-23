
"use client";

import { Leaf, ShieldCheck, Calculator, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function TopBar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Início", href: "/", icon: Home },
    { label: "Simulador", href: "/simulator", icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-2xl">
            <Leaf className="text-primary-foreground w-6 h-6" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-serif text-sm font-black tracking-tight text-primary leading-none">
              VLS SYSTEMS
            </h1>
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground mt-1">
              Audit & Intelligence
            </p>
          </div>
        </div>
        
        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                pathname === item.href 
                  ? "bg-primary text-primary-foreground shadow-lg" 
                  : "text-muted-foreground hover:bg-muted/50"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
