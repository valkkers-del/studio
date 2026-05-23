
"use client";

import { Leaf, ShieldCheck, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function PropertyHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 py-4">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(184,154,69,0.3)]">
            <Leaf className="text-primary-foreground w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold tracking-tight text-primary">AgroVLS</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Premium Intelligence</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-foreground">Valquiria Lemes</span>
            <span className="text-[9px] uppercase tracking-tighter text-accent font-black">Audit Mode Active</span>
          </div>
          <Avatar className="w-10 h-10 border-2 border-primary/20">
            <AvatarImage src="https://picsum.photos/seed/val/100/100" />
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
