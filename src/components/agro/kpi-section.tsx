
"use client";

import { TrendingUp, Droplets, Zap, ShieldAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function KPISection() {
  const kpis = [
    { label: "Produtividade", value: "84.2", unit: "t/ha", icon: TrendingUp, color: "text-emerald" },
    { label: "Umidade Solo", value: "22", unit: "%", icon: Droplets, color: "text-blue-400" },
    { label: "Consumo Energia", value: "1.2", unit: "MW/h", icon: Zap, color: "text-gold" },
    { label: "Risco Patrimonial", value: "Baixo", unit: "", icon: ShieldAlert, color: "text-emerald" },
  ];

  return (
    <section className="grid grid-cols-2 gap-3">
      {kpis.map((kpi, i) => (
        <Card key={i} className="border-border/40 bg-card/50 backdrop-blur-sm overflow-hidden group hover:border-primary/50 transition-all">
          <CardContent className="p-4 flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{kpi.label}</span>
            </div>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-xl font-black font-mono tracking-tighter text-foreground">{kpi.value}</span>
              <span className="text-[10px] font-bold text-muted-foreground">{kpi.unit}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
