
"use client";

import { useState } from "react";
import { TopBar } from "@/components/agro/top-bar";
import { KPISection } from "@/components/agro/kpi-section";
import { GeoMap } from "@/components/agro/geo-map";
import { EnvironmentalAlert } from "@/components/agro/environmental-alert";
import { OfficialFooter } from "@/components/agro/official-footer";
import { PortfolioManual } from "@/components/agro/portfolio-manual";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Sparkles } from "lucide-react";
import Link from "next/link";

export default function DashboardExecutivo() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar />
      <PortfolioManual />
      
      <main className="px-6 py-8 max-w-5xl mx-auto space-y-10">
        {/* Camada de Visão Geral */}
        <header className="space-y-2">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Status de Governança</h2>
          <h1 className="text-4xl font-black text-primary font-headline tracking-tighter">Auditoria Patrimonial</h1>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Mapa Ilustrativo das Glebas */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Zoneamento Geográfico</span>
              <GeoMap />
            </div>
            
            <KPISection />
          </div>

          <div className="space-y-6">
            {/* Checklist de Conformidade Oculto */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Certidões Gerenciais</span>
              <EnvironmentalAlert />
            </div>

            {/* Ação de IA */}
            <Card className="bg-primary/5 border-primary/20 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <BrainCircuit className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-sm text-primary uppercase tracking-tight">Inteligência Jurídica</h3>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Acione o motor de GenAI para gerar argumentações técnicas de valorização baseadas em conformidade.
              </p>
              <Link href="/governance" className="block">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black text-[10px] uppercase tracking-widest h-12 shadow-xl">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Gerar Argumentação Técnica
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </main>

      <OfficialFooter />
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border ${className}`}>
      {children}
    </div>
  );
}
