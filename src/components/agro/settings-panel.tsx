
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Shield, Bell, Cloud, Lock } from "lucide-react";

export function SettingsPanel() {
  return (
    <div className="space-y-4">
       <Card className="border-border/40 bg-card/50">
          <CardHeader>
            <CardTitle className="text-sm font-serif font-bold text-primary">Configurações de Auditoria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <Label className="text-xs font-bold">Alertas de Geofence</Label>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Cloud className="w-4 h-4 text-muted-foreground" />
                <Label className="text-xs font-bold">Backup em Nuvem</Label>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-muted-foreground" />
                <Label className="text-xs font-bold">Criptografia AES-256</Label>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
       </Card>
       
       <Button className="w-full bg-primary text-primary-foreground font-black uppercase text-[10px] tracking-widest h-12 shadow-lg">
          <Shield className="w-4 h-4 mr-2" />
          Exportar Relatório Consolidado
       </Button>
    </div>
  );
}
