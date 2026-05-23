"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Maximize2, MapPin, Share2, Camera, Compass } from "lucide-react";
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
      {/* Grade de Coordenadas Profissional (Inspirada no Screenshot) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="w-full h-full border border-white/5 grid grid-cols-4 grid-rows-4 opacity-40">
           {[...Array(16)].map((_, i) => (
             <div key={i} className="border-[0.5px] border-white/10 relative">
                {i === 0 && <span className="absolute top-2 left-2 text-[8px] font-mono text-white/40">20°40'07"S</span>}
                {i === 4 && <span className="absolute top-2 left-2 text-[8px] font-mono text-white/40">20°40'09"S</span>}
                {i === 8 && <span className="absolute top-2 left-2 text-[8px] font-mono text-white/40">20°40'11"S</span>}
             </div>
           ))}
        </div>
      </div>

      <div className="absolute top-6 right-6 z-20 flex flex-col gap-3">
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

      <div className="absolute bottom-20 left-6 z-20">
         <div className="p-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 flex flex-col gap-1">
            <Compass className="w-5 h-5 text-white animate-pulse" />
            <span className="text-[7px] font-bold text-white uppercase text-center">N</span>
         </div>
      </div>

      <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-background/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-widest text-foreground">Live: Sentinel-2 High Res</span>
        </div>
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <Camera className="w-3 h-3 text-white" />
          <span className="text-[8px] font-black uppercase tracking-widest text-white">Drone Feed: Gleba 1C Active</span>
        </div>
      </div>
      
      <CardContent className="p-0 aspect-[16/9] bg-muted/20 relative overflow-hidden">
        {/* Camada de Satélite de Alta Definição */}
        <div className="absolute inset-0 grayscale contrast-125 saturate-150">
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1594750012957-990f4b7c1b03?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center" />
           <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
        </div>

        {/* Overlay do Polígono da Propriedade */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="flex gap-2">
               <div className="w-32 h-40 bg-emerald-500/10 border-2 border-emerald-400/40 rounded-sm flex items-center justify-center relative backdrop-blur-[1px]">
                  <span className="text-[8px] font-black uppercase tracking-widest text-emerald-300 -rotate-90 opacity-60">Gleba 1B</span>
               </div>
               <div className="w-48 h-40 bg-primary/20 border-2 border-primary/80 rounded-sm flex items-center justify-center relative shadow-[0_0_50px_rgba(184,154,69,0.2)] backdrop-blur-[2px]">
                  <div className="absolute top-4 right-4 flex flex-col items-center">
                     <MapPin className="w-6 h-6 text-primary drop-shadow-lg animate-bounce" />
                     <span className="text-[8px] font-black bg-primary text-black px-2 py-0.5 rounded-full mt-1">GLEBA 1C</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary -rotate-90">SÍTIO PONTE ALTA</span>
               </div>
            </div>

            {/* Rio Toicinho Queimado Georreferenciado */}
            <div className="absolute -bottom-12 -left-32 -right-32 h-10 bg-blue-500/30 backdrop-blur-xl border-y border-blue-400/40 flex items-center px-12 overflow-hidden shadow-[0_-20px_50px_rgba(59,130,246,0.1)]">
               <div className="flex gap-16 animate-pulse">
                  {[...Array(8)].map((_, i) => (
                    <span key={i} className="text-[8px] font-black uppercase tracking-[0.5em] text-blue-100/60 whitespace-nowrap">
                      RIO TOICINHO QUEIMADO — 48°07'30" O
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
