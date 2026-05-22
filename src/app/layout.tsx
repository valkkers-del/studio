
import type {Metadata} from 'next';
import './globals.css';
import {SidebarProvider, SidebarTrigger} from '@/components/ui/sidebar';
import {AppSidebar} from '@/components/layout/app-sidebar';
import {Toaster} from '@/components/ui/toaster';
import { TreeDeciduous } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'VLS Systems | Rural Property Audit',
  description: 'Advanced governance and analytical dashboard for rural properties by Valquiria Lemes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent/30 selection:text-accent-foreground">
        <SidebarProvider>
          <div className="flex min-h-screen w-full flex-col">
            {/* Cabeçalho Superior Premium */}
            <header className="h-20 border-b bg-primary flex items-center justify-between px-6 md:px-10 sticky top-0 z-50 shadow-md">
              <div className="flex items-center gap-6">
                <SidebarTrigger className="text-white hover:bg-white/10" />
                <div className="flex items-center gap-3">
                  <TreeDeciduous className="text-accent w-6 h-6" />
                  <h1 className="text-2xl font-black text-white tracking-tighter font-headline">
                    VLS <span className="text-accent italic">Systems</span>
                  </h1>
                </div>
              </div>
              
              <nav className="hidden md:flex items-center gap-8">
                <Link href="/" className="text-xs font-black uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Início</Link>
                <Link href="/simulator" className="text-xs font-black uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Simulador de Valores</Link>
                <div className="w-px h-6 bg-white/10 mx-2" />
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-[10px] font-bold text-white/70 uppercase">Modo Seguro Ativado</span>
                </div>
              </nav>
            </header>

            <div className="flex flex-1">
              <AppSidebar />
              <main className="flex-1 flex flex-col min-w-0 bg-background">
                <div className="flex-1 p-4 md:p-12 lg:p-16 max-w-7xl mx-auto w-full">
                  {children}
                </div>
                
                {/* Rodapé Corporativo Sofisticado */}
                <footer className="py-12 px-10 border-t bg-card/80 backdrop-blur-md">
                  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
                      <div className="space-y-1">
                        <span className="text-[11px] font-black uppercase tracking-[0.25em] text-primary/80 block">Segurança Patrimonial Ativa</span>
                        <p className="text-[10px] text-muted-foreground">Monitoramento de Ativos VLS &copy; {new Date().getFullYear()}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-2">
                      <p className="text-sm font-semibold text-primary">
                        VLS Systems | Desenvolvido por <span className="font-black italic text-accent underline decoration-accent/30 underline-offset-4">Valquiria Lemes</span> | Student de IA
                      </p>
                      <div className="flex gap-4 opacity-50 text-[10px] uppercase tracking-widest font-bold">
                        <span>Audit</span>
                        <span>Governance</span>
                        <span>Intelligence</span>
                      </div>
                    </div>
                  </div>
                </footer>
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
