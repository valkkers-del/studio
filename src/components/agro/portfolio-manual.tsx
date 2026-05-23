
"use client";

import { Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function PortfolioManual() {
  return (
    <div className="px-4 pt-6 max-w-lg mx-auto">
      <Alert className="bg-primary/5 border-primary/20">
        <Info className="h-4 w-4 text-primary" />
        <AlertTitle className="text-xs font-bold text-primary uppercase tracking-widest">Aviso de Auditoria</AlertTitle>
        <AlertDescription className="text-[10px] text-muted-foreground">
          Modo de auditoria patrimonial ativado para Gleba B e C. Monitoramento via satélite Sentinel-2 em tempo real.
        </AlertDescription>
      </Alert>
    </div>
  );
}
