"use client";

import { TrendingUp, Droplets, Layout, Scale, Calculator, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getProductionData, formatNumber } from "@/lib/property-data";
import { useEffect, useState } from "react";

export function KPISection() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData(getProductionData());
  }, []);

  if (!data) return null;

  const kpis = [
    { label: "Tons / Alqueire", value: formatNumber(data.yieldPerAlqueire), unit: "t/alq", icon: Scale, color: "text-accent" },
    { label: "Produção Total", value: formatNumber(data.totalProduction), unit: "tons", icon: Calculator, color: "text-primary" },
    { label: "Cana Entregue", value: "0.0", unit: "tons", icon: TrendingUp, color: "text-muted-foreground" },
    { label: "Risco Patrimonial", value: data.riskLevel, unit: "", icon: ShieldCheck, color: "text-emerald" },
  ];

  return (
    <section className="grid grid-cols-2 gap-3">
      {kpis.map((kpi, i) => (
        <Card key={i} className="border-border/40 bg-card/50 backdrop-blur-sm group hover:border-primary/50 transition-all rounded-2xl">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">{kpi.label}</span>
            </div>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-xl font-black font-mono tracking-tighter text-foreground">{kpi.value}</span>
              <span className="text-[9px] font-bold text-muted-foreground">{kpi.unit}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
