"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, Search } from "lucide-react";
import { getEnvironmentalData } from "@/lib/property-data";
import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function EnvironmentalAlert() {
  const [status, setStatus] = useState<any[]>([]);

  useEffect(() => {
    setStatus(getEnvironmentalData());
  }, []);

  return (
    <Card className="border-border/40 bg-card/50">
      <CardHeader className="py-4">
        <CardTitle className="text-sm font-serif font-bold text-primary">Conformidade e Governança</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {status.map((item, i) => (
          <div key={i} className="flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${item.status === 'Regularizado' ? 'bg-accent/10' : 'bg-amber-500/10'}`}>
                {item.status === 'Regularizado' ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <AlertCircle className="w-4 h-4 text-amber-500" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-foreground">{item.label}</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Search className="w-3 h-3 text-muted-foreground hover:text-primary transition-colors" />
                      </TooltipTrigger>
                      <TooltipContent className="bg-popover border-border max-w-[200px] break-all">
                        <p className="text-[10px] font-mono">{item.registry}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-[9px] text-muted-foreground uppercase">{item.date}</p>
              </div>
            </div>
            <Badge className={item.status === 'Regularizado' ? 'bg-accent/10 text-accent' : 'bg-amber-500/10 text-amber-500'}>
              {item.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}