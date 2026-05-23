"use client";

import { useState } from "react";
import { PropertyHeader } from "@/components/agro/property-header";
import { KPISection } from "@/components/agro/kpi-section";
import { GeoMap } from "@/components/agro/geo-map";
import { NDVIPanel } from "@/components/agro/ndvi-panel";
import { MarketTicker } from "@/components/agro/market-ticker";
import { EnvironmentalAlert } from "@/components/agro/environmental-alert";
import { BottomNavigation } from "@/components/agro/bottom-navigation";
import { SettingsPanel } from "@/components/agro/settings-panel";
import { OfficialFooter } from "@/components/agro/official-footer";
import { PortfolioManual } from "@/components/agro/portfolio-manual";

export default function AgroVLSApp() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background pb-32">
      <PropertyHeader />
      <PortfolioManual />
      
      <main className="px-4 py-4 max-w-lg mx-auto">
        {activeTab === 'home' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <KPISection />
            <NDVIPanel />
            <MarketTicker />
          </div>
        )}

        {activeTab === 'map' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <GeoMap />
            <NDVIPanel />
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <MarketTicker />
            <KPISection />
          </div>
        )}

        {activeTab === 'environment' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <EnvironmentalAlert />
            <NDVIPanel />
            <GeoMap />
          </div>
        )}

        {activeTab === 'settings' && (activeTab === 'settings' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <SettingsPanel />
          </div>
        ))}
      </main>

      <OfficialFooter />
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
