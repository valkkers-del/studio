
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, History, ShieldCheck } from "lucide-react";

export function EnvironmentalAlert() {
  const status = [
    { label: "CAR", status: "Pago & Ativo", date: "Certificado Regularizado" },
    { label: "CCIR", status: "Pago & Ativo", date: "Anuidade Quitada" },
    { label: "ITR", status: "Pago & Ativo", date: "Exercício Integralizado" },
    { label: "ATR", status: "Pago & Ativo", date: "Métrica Consecana 2026" },
  ];

  return (
    <div className="space-y-3">
      {status.map((item, i) => (
        <Card key={i} className="border-border/40 bg-card/30 hover:bg-card/50 transition-all rounded-2xl group border-l-4 border-l-emerald-500/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-xl bg-emerald-500/10">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-black text-foreground uppercase tracking-widest">{item.label}</p>
                <p className="text-[9px] text-muted-foreground uppercase font-bold">{item.date}</p>
              </div>
            </div>
            <Badge className="text-[10px] font-black uppercase tracking-tighter bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-3 py-1">
              {item.status}
            </Badge>
          </CardContent>
        </Card>
      ))}
      <div className="pt-2">
        <button className="w-full py-4 rounded-2xl border border-dashed border-border text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary hover:border-primary transition-all flex items-center justify-center gap-2">
           <History className="w-4 h-4" />
           Auditar Histórico de Conformidade Plena
        </button>
      </div>
    </div>
  );
}
