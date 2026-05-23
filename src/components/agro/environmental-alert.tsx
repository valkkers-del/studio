
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function EnvironmentalAlert() {
  const status = [
    { label: "CAR", status: "Regular", date: "Jan 2024" },
    { label: "CCIR", status: "Regular", date: "Dez 2023" },
    { label: "ITR", status: "Pendente", date: "Aguardando" },
    { label: "Georref.", status: "Regular", date: "Fev 2024" },
  ];

  return (
    <Card className="border-border/40 bg-card/50">
      <CardHeader className="py-4">
        <CardTitle className="text-sm font-serif font-bold text-primary">Conformidade Ambiental</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {status.map((item, i) => (
          <div key={i} className="flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${item.status === 'Regular' ? 'bg-accent/10' : 'bg-destructive/10'}`}>
                {item.status === 'Regular' ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <AlertCircle className="w-4 h-4 text-destructive" />}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">{item.label}</p>
                <p className="text-[9px] text-muted-foreground uppercase">{item.date}</p>
              </div>
            </div>
            <Badge className={item.status === 'Regular' ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'}>
              {item.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
