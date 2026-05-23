
"use client";

import { Scale, Zap, Calculator, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getProductionData, formatNumber, getMarketData, PROPERTY_DATA } from "@/lib/property-data";
import { useEffect, useState } from "react";

export function KPISection() {
  const [data, setData] = useState<any>(null);
  const [market, setMarket] = useState<any>(null);

  useEffect(() => {
    setData(getProductionData());
    setMarket(getMarketData());
  }, []);

  if (!data || !market) return null;

  const kpis = [
    { 
      label: "Tons / Alqueire", 
      value: formatNumber(data.yieldPerAlqueire), 
      unit: "t/safra", 
      icon: Scale, 
      color: "text-accent",
      sub: "Base: Excelente" 
    },
    { 
      label: "Safra Total (Gleba)", 
      value: formatNumber(data.totalProduction), 
      unit: "tons", 
      icon: Zap, 
      color: "text-primary",
      sub: "Em 8 Alq Produtivos" 
    },
    { 
      label: "Valor / Alqueire", 
      value: formatNumber(market.pricePerAlqueire / 1000), 
      unit: "k R$", 
      icon: Calculator, 
      color: "text-accent",
      sub: "Referência 2026" 
    },
    { 
      label: "Risco Patrimonial", 
      value: "ZERO", 
      unit: "blindado", 
      icon: ShieldCheck, 
      color: "text-emerald-500",
      sub: "Jurídico Ok" 
    },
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
              <span className="text-xl font-black font-mono tracking-tighter text-foreground uppercase">{kpi.value}</span>
              <span className="text-[9px] font-bold text-muted-foreground uppercase">{kpi.unit}</span>
            </div>
            <p className="text-[7px] font-black uppercase text-muted-foreground/50 tracking-tighter mt-1">{kpi.sub}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
