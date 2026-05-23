
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Search, History } from "lucide-react";

export function EnvironmentalAlert() {
  const status = [
    { label: "CAR", status: "Regularizado", date: "Certificado Ativo" },
    { label: "CCIR", status: "Regularizado", date: "Anuidade Paga" },
    { label: "ITR", status: "Em Análise", date: "Exercício 2024" },
    { label: "GEO", status: "Regularizado", date: "Averbado" },
  ];

  return (
    <div className="space-y-3">
      {status.map((item, i) => (
        <Card key={i} className="border-border/40 bg-card/30 hover:bg-card/50 transition-all rounded-2xl group">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl ${item.status === 'Regularizado' ? 'bg-accent/10' : 'bg-primary/10'}`}>
                <CheckCircle2 className={`w-4 h-4 ${item.status === 'Regularizado' ? 'text-accent' : 'text-primary'}`} />
              </div>
              <div>
                <p className="text-xs font-black text-foreground uppercase tracking-widest">{item.label}</p>
                <p className="text-[9px] text-muted-foreground uppercase font-bold">{item.date}</p>
              </div>
            </div>
            <Badge className={`text-[9px] font-black uppercase tracking-tighter ${
              item.status === 'Regularizado' 
                ? 'bg-accent/10 text-accent border-accent/20' 
                : 'bg-primary/10 text-primary border-primary/20'
            }`}>
              {item.status}
            </Badge>
          </CardContent>
        </Card>
      ))}
      <div className="pt-2">
        <button className="w-full py-3 rounded-2xl border border-dashed border-border text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary hover:border-primary transition-all flex items-center justify-center gap-2">
           <History className="w-3 h-3" />
           Ver Histórico de Matrículas
        </button>
      </div>
    </div>
  );
}
