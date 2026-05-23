
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Maximize2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GeoMap() {
  return (
    <Card className="border-border/40 bg-card/50 overflow-hidden relative group">
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <Button size="icon" variant="secondary" className="w-8 h-8 rounded-lg bg-background/80"><Maximize2 className="w-4 h-4" /></Button>
        <Button size="icon" variant="secondary" className="w-8 h-8 rounded-lg bg-background/80"><Layers className="w-4 h-4" /></Button>
      </div>
      <CardContent className="p-0 aspect-video bg-muted relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full bg-accent/10 animate-pulse flex items-center justify-center">
               <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-accent/40" />
               </div>
            </div>
            <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-accent">Gis Layer: NDVI Overlap</p>
          </div>
        </div>
        
        {/* Mock representation of the Rio Toicinho Queimado */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-blue-900/20 backdrop-blur-sm border-t border-blue-400/20 flex items-center px-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-blue-300">Rio Toicinho Queimado</span>
        </div>
      </CardContent>
    </Card>
  );
}
