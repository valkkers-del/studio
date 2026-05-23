
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function MarketTicker() {
  const commodities = [
    { name: "Cana-de-Açúcar", price: "148.50", change: "+1.2%", up: true },
    { name: "Boi Gordo", price: "245.20", change: "-0.4%", up: false },
    { name: "Milho (Saca)", price: "62.30", change: "+0.8%", up: true },
  ];

  return (
    <section className="space-y-2">
      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-1">Cotações de Mercado</h3>
      <div className="space-y-2">
        {commodities.map((item, i) => (
          <Card key={i} className="border-border/40 bg-card/30">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-foreground">{item.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-black">B3 / BM&F</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm font-black text-foreground">R$ {item.price}</span>
                <div className={`flex items-center gap-1 text-[10px] font-bold ${item.up ? 'text-accent' : 'text-destructive'}`}>
                  {item.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {item.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
