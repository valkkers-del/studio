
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-t border-border/50 pb-8 pt-3 px-6">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === tab.id ? 'text-primary scale-110' : 'text-muted-foreground'
            }`}
          >
            <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'animate-pulse-gold' : ''}`} />
            <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
            {activeTab === tab.id && <div className="w-1 h-1 rounded-full bg-primary" />}
          </button>
        ))}
      </div>
    </nav>
  );
}
