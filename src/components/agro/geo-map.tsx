
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Maximize2, Layers, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GeoMap() {
  return (
    <Card className="border-border/40 bg-card/50 overflow-hidden relative group rounded-[32px] shadow-2xl">
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-3">
        <Button size="icon" variant="secondary" className="w-10 h-10 rounded-2xl bg-background/90 shadow-xl border-border/50">
          <Maximize2 className="w-4 h-4" />
        </Button>
        <Button size="icon" variant="secondary" className="w-10 h-10 rounded-2xl bg-background/90 shadow-xl border-border/50">
          <Layers className="w-4 h-4" />
        </Button>
      </div>
      
      <CardContent className="p-0 aspect-[16/9] bg-muted/20 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Glebas Layout Representation */}
            <div className="flex gap-1">
               <div className="w-24 h-48 bg-emerald/20 border-2 border-emerald/40 rounded-xl flex items-center justify-center relative group-hover:bg-emerald/30 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald -rotate-90">Gleba B</span>
               </div>
               <div className="w-32 h-48 bg-primary/20 border-2 border-primary/40 rounded-xl flex items-center justify-center relative group-hover:bg-primary/30 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary -rotate-90">Gleba C</span>
                  <MapPin className="absolute top-4 right-4 w-4 h-4 text-primary animate-bounce" />
               </div>
            </div>

            {/* Rio Toicinho Queimado */}
            <div className="absolute -bottom-8 -left-12 -right-12 h-6 bg-blue-500/20 backdrop-blur-md border-y border-blue-400/20 flex items-center px-8 overflow-hidden">
               <div className="flex gap-12 animate-pulse">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[8px] font-black uppercase tracking-[0.4em] text-blue-300/60 whitespace-nowrap">
                      Rio Toicinho Queimado
                    </span>
                  ))}
               </div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-6 left-6 flex items-center gap-2 bg-background/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-widest text-foreground">Live Satellite Feed: Sentinel-2</span>
        </div>
      </CardContent>
    </Card>
  );
}
