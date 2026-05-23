"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Maximize2, Layers, MapPin, Share2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROPERTY_DATA } from "@/lib/property-data";
import { useToast } from "@/hooks/use-toast";

export function GeoMap() {
  const { toast } = useToast();

  const handleExportGoogleEarth = () => {
    const url = `https://earth.google.com/web/@${PROPERTY_DATA.centroidCoords.latDecimal},${PROPERTY_DATA.centroidCoords.lngDecimal},540a,d,35y,0h,0t,0r`;
    window.open(url, '_blank');
    toast({
      title: "Exportando para Google Earth",
      description: "Abrindo coordenadas da Gleba 1C em nova aba.",
    });
  };

  return (
    <Card className="border-border/40 bg-card/50 overflow-hidden relative group rounded-[32px] shadow-2xl">
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-3">
        <Button size="icon" variant="secondary" className="w-10 h-10 rounded-2xl bg-background/90 shadow-xl border-border/50 hover:text-primary transition-colors">
          <Maximize2 className="w-4 h-4" />
        </Button>
        <Button 
          onClick={handleExportGoogleEarth}
          size="icon" 
          variant="secondary" 
          className="w-10 h-10 rounded-2xl bg-background/90 shadow-xl border-border/50 hover:text-primary transition-colors"
        >
          <Share2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-background/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-widest text-foreground">Live: Sentinel-2 Satellite</span>
        </div>
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <Camera className="w-3 h-3 text-white" />
          <span className="text-[8px] font-black uppercase tracking-widest text-white">Drone Feed: Gleba 1C Active</span>
        </div>
      </div>
      
      <CardContent className="p-0 aspect-[16/9] bg-muted/20 relative">
        {/* Visual Representation of Sugarcane Fields */}
        <div className="absolute inset-0 flex items-center justify-center opacity-80 mix-blend-overlay pointer-events-none">
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1594750012957-990f4b7c1b03?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center grayscale contrast-125" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="flex gap-2">
               <div className="w-28 h-48 bg-emerald/20 border-2 border-emerald/60 rounded-xl flex items-center justify-center relative group-hover:bg-emerald/30 transition-all backdrop-blur-sm">
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald -rotate-90">Gleba 1B (Mata)</span>
               </div>
               <div className="w-40 h-48 bg-primary/20 border-2 border-primary/60 rounded-xl flex items-center justify-center relative group-hover:bg-primary/30 transition-all backdrop-blur-sm">
                  <div className="absolute top-4 right-4 flex flex-col items-center">
                     <MapPin className="w-5 h-5 text-primary animate-bounce" />
                     <span className="text-[8px] font-black bg-primary text-black px-1.5 py-0.5 rounded-sm mt-1">GLEBA 1C</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary -rotate-90">Cana-de-Açúcar</span>
               </div>
            </div>

            <div className="absolute -bottom-10 -left-16 -right-16 h-8 bg-blue-500/20 backdrop-blur-md border-y border-blue-400/30 flex items-center px-8 overflow-hidden">
               <div className="flex gap-12 animate-pulse">
                  {[...Array(6)].map((_, i) => (
                    <span key={i} className="text-[8px] font-black uppercase tracking-[0.4em] text-blue-300/80 whitespace-nowrap">
                      Rio Toicinho Queimado
                    </span>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
