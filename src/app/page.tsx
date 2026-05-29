
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { PropertyHeader } from "@/components/agro/property-header";
import { KPISection } from "@/components/agro/kpi-section";
import { NDVIPanel } from "@/components/agro/ndvi-panel";
import { MarketTicker } from "@/components/agro/market-ticker";
import { EnvironmentalAlert } from "@/components/agro/environmental-alert";
import { BottomNavigation } from "@/components/agro/bottom-navigation";
import { SettingsPanel } from "@/components/agro/settings-panel";
import { OfficialFooter } from "@/components/agro/official-footer";
import { PortfolioManual } from "@/components/agro/portfolio-manual";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { downloadFile, generateLaudoText } from "@/lib/export-utils";
import { getMarketData, getProductionData, PROPERTY_DATA, formatCurrency, formatNumber } from "@/lib/property-data";

// Importação dinâmica do mapa para evitar erros de SSR (window is not defined)
const GeoMap = dynamic(() => import("@/components/agro/geo-map").then((mod) => mod.GeoMap), {
  ssr: false,
  loading: () => <div className="aspect-[16/9] bg-muted/20 animate-pulse rounded-[32px] flex items-center justify-center text-[10px] font-black uppercase tracking-widest">Carregando Mapa...</div>
});

export default function AgroVLSApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateReport = () => {
    setLoading(true);
    toast({
      title: "Iniciando Auditoria Inteligente",
      description: "Processando argumentação jurídica para Gleba 1C...",
    });

    setTimeout(() => {
      const market = getMarketData();
      const prod = getProductionData();
      
      const content = generateLaudoText({
        propertyName: PROPERTY_DATA.name,
        pricePerAlqueire: formatCurrency(market.pricePerAlqueire),
        totalValue: formatCurrency(market.totalPatrimonialValue),
        totalProduction: formatNumber(prod.totalProduction),
        executiveSummary: "Auditoria jurídica concluiu que a Gleba 1C possui conformidade plena, com matrícula atualizada e georreferenciamento averbado.",
        argumentation: "A gleba apresenta excelente drenagem e face norte de exposição solar, o que otimiza a conversão de ATR. O valor patrimonial está blindado por certidões negativas de ônus e registro CAR ativo."
      });

      downloadFile("Auditoria_Argumentacao_VLS.txt", content);
      setLoading(false);
      
      toast({
        title: "Relatório Gerado",
        description: "A auditoria de argumentação foi baixada com sucesso.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <PropertyHeader />
      <PortfolioManual />
      
      <main className="px-4 py-4 max-w-lg mx-auto space-y-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <KPISection />
            <NDVIPanel />
            
            <div className="pt-2">
              <Button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full h-16 bg-primary text-primary-foreground font-black uppercase text-[11px] tracking-[0.2em] rounded-[24px] shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5 animate-pulse" />}
                {loading ? "Processando..." : "Auditoria de Argumentação Jurídica"}
              </Button>
            </div>

            <MarketTicker />
          </div>
        )}

        {activeTab === 'map' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <GeoMap />
            <div className="grid grid-cols-2 gap-3">
               <div className="p-4 bg-card/30 rounded-2xl border border-border/40">
                  <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground block mb-1">Área Total</span>
                  <div className="text-sm font-black text-white">24.20 Hectares</div>
               </div>
               <div className="p-4 bg-card/30 rounded-2xl border border-border/40">
                  <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground block mb-1">Auditoria</span>
                  <div className="text-sm font-black text-primary">10 Alqueires</div>
               </div>
            </div>
            <NDVIPanel />
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <MarketTicker />
            <KPISection />
            <div className="p-6 bg-primary/5 rounded-[32px] border border-primary/20 text-center space-y-4">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Inteligência de Preços</h4>
               <p className="text-xs text-muted-foreground">Acesse o simulador completo para ver a amostragem de imobiliárias e cálculos venais.</p>
               <Button variant="outline" className="rounded-xl border-primary/30 text-primary uppercase text-[9px] font-black" onClick={() => window.location.href='/simulator'}>
                  Abrir Simulador <ArrowRight className="w-3 h-3 ml-2" />
               </Button>
            </div>
          </div>
        )}

        {activeTab === 'environment' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <EnvironmentalAlert />
            <GeoMap />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <SettingsPanel />
          </div>
        )}
      </main>

      <OfficialFooter />
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
