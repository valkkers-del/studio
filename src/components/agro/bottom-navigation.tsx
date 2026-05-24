
"use client";

import { Home, Map, TrendingUp, ShieldCheck, Settings } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'map', icon: Map, label: 'Gis' },
    { id: 'market', icon: TrendingUp, label: 'Mercado' },
    { id: 'environment', icon: ShieldCheck, label: 'Eco' },
    { id: 'settings', icon: Settings, label: 'Ajustes' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-2xl border-t border-border/50 pb-safe-area-inset-bottom pt-3 px-6 h-24">
      <div className="max-w-lg mx-auto flex items-center justify-between h-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1.5 transition-all active:scale-95 ${
              activeTab === tab.id ? 'text-primary scale-110' : 'text-muted-foreground'
            }`}
          >
            <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? 'animate-pulse-gold' : ''}`} />
            <span className="text-[10px] font-black uppercase tracking-tighter">{tab.label}</span>
            {activeTab === tab.id && <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(184,154,69,0.6)]" />}
          </button>
        ))}
      </div>
    </nav>
  );
}
