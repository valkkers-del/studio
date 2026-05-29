
"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Maximize2, Camera, Share2, Layers, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROPERTY_DATA } from "@/lib/property-data";
import { useToast } from "@/hooks/use-toast";

export function GeoMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window === "undefined" || !mapContainerRef.current) return;

    let isMounted = true;

    const initMap = async () => {
      try {
        const L = (await import("leaflet")).default;
        if (!isMounted) return;
        
        await import("leaflet/dist/leaflet.css");
        if (!isMounted) return;

        // Proteção contra inicialização duplicada (comum em Strict Mode do React)
        if (mapRef.current || (mapContainerRef.current as any)?._leaflet_id) {
          return;
        }

        const map = L.map(mapContainerRef.current!, {
          center: [PROPERTY_DATA.centroidCoords.latDecimal, PROPERTY_DATA.centroidCoords.lngDecimal],
          zoom: 17,
          zoomControl: false,
          attributionControl: false
        });

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 19
        }).addTo(map);

        const polyCoords: any[] = [
          [PROPERTY_DATA.centroidCoords.latDecimal + 0.002, PROPERTY_DATA.centroidCoords.lngDecimal - 0.003],
          [PROPERTY_DATA.centroidCoords.latDecimal + 0.002, PROPERTY_DATA.centroidCoords.lngDecimal + 0.003],
          [PROPERTY_DATA.centroidCoords.latDecimal - 0.002, PROPERTY_DATA.centroidCoords.lngDecimal + 0.003],
          [PROPERTY_DATA.centroidCoords.latDecimal - 0.002, PROPERTY_DATA.centroidCoords.lngDecimal - 0.003],
        ];

        L.polygon(polyCoords, {
          color: "oklch(72% 0.1 85)", 
          fillColor: "oklch(72% 0.1 85)",
          fillOpacity: 0.2,
          weight: 2
        }).addTo(map).bindPopup("<b>GLEBA 1C</b><br>10 Alqueires Auditados");

        const customIcon = L.divIcon({
          className: 'bg-primary w-4 h-4 rounded-full border-2 border-white shadow-xl',
          iconSize: [16, 16]
        });

        L.marker([PROPERTY_DATA.centroidCoords.latDecimal, PROPERTY_DATA.centroidCoords.lngDecimal], { icon: customIcon })
          .addTo(map)
          .bindPopup(PROPERTY_DATA.name);

        mapRef.current = map;
        setMapReady(true);
      } catch (error) {
        console.error("Erro ao carregar o mapa:", error);
      }
    };

    initMap();

    return () => {
      isMounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const handleExportGoogleEarth = () => {
    const lat = PROPERTY_DATA.centroidCoords.latDecimal;
    const lng = PROPERTY_DATA.centroidCoords.lngDecimal;
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    
    window.open(url, '_blank');
    
    toast({
      title: "Abrindo Localização Real",
      description: "Navegando para as coordenadas da Gleba 1C.",
    });
  };

  const toggleLayer = (layerName: string) => {
    toast({
      title: `Camada: ${layerName}`,
      description: "Atualizando visualização multiespectral...",
    });
  };

  return (
    <Card className="border-border/40 bg-card/50 overflow-hidden relative group rounded-[32px] shadow-2xl">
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

      <div className="absolute top-6 right-6 z-20 flex flex-col gap-3">
        <Button onClick={() => mapRef.current?.zoomIn()} size="icon" variant="secondary" className="w-10 h-10 rounded-2xl bg-background/90 shadow-xl border-border/50 hover:text-primary transition-colors">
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

      <div className="absolute bottom-6 left-6 z-20 flex gap-2">
         <Button onClick={() => toggleLayer('Cana')} size="sm" variant="secondary" className="rounded-xl bg-black/60 text-[8px] font-black uppercase tracking-widest border border-white/10 hover:bg-primary hover:text-primary-foreground">
            <Layers className="w-3 h-3 mr-1" /> Camadas
         </Button>
         <Button onClick={() => toggleLayer('NDVI')} size="sm" variant="secondary" className="rounded-xl bg-black/60 text-[8px] font-black uppercase tracking-widest border border-white/10 hover:bg-accent hover:text-accent-foreground">
            <Zap className="w-3 h-3 mr-1" /> NDVI
         </Button>
      </div>

      <CardContent className="p-0 aspect-[16/9] bg-muted/20 relative">
        <div ref={mapContainerRef} className="w-full h-full z-0" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-blue-500/20 backdrop-blur-md border-t border-blue-400/20 z-10 flex items-center px-6 overflow-hidden">
          <div className="flex gap-16 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="text-[7px] font-black uppercase tracking-[0.5em] text-blue-100/60 whitespace-nowrap">
                UTM 48°07'30" O — GLEBA 1C MONITORADA
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
