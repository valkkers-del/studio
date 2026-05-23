"use client";

import { TrendingUp, Droplets, Zap, ShieldAlert, BarChart3, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getProductionData } from "@/lib/property-data";
import { useEffect, useState } from "react";

export function KPISection() {
  const [kpis, setKpis] = useState<any[]>([]);

  useEffect(() => {
    setKpis(getProductionData());
  }, []);

  const getIcon = (label: string) => {
    switch (label) {
      case "Produtividade": return TrendingUp;
      case "Umidade Solo": return Droplets;
      case "Área Total": return BarChart3;
      default: return ShieldCheck;
    }
  };

  return (
    <section className="grid grid-cols-2 gap-3">
      {kpis.map((kpi, i) => {
        const Icon = getIcon(kpi.label);
        return (
          <Card key={i} className="border-border/40 bg-card/50 backdrop-blur-sm overflow-hidden group hover:border-primary/50 transition-all">
            <CardContent className="p-4 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <Icon className={`w-4 h-4 ${kpi.color}`} />
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{kpi.label}</span>
              </div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-xl font-black font-mono tracking-tighter text-foreground">{kpi.value}</span>
                <span className="text-[10px] font-bold text-muted-foreground">{kpi.unit}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}