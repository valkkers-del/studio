import type {Metadata} from 'next';
import './globals.css';
import {SidebarProvider} from '@/components/ui/sidebar';
import {AppSidebar} from '@/components/layout/app-sidebar';
import {Toaster} from '@/components/ui/toaster';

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
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <main className="flex-1 flex flex-col min-w-0">
              <div className="flex-1 p-4 md:p-10">
                {children}
              </div>
              <footer className="py-12 px-10 border-t bg-card/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
                    <div className="space-y-1">
                      <span className="text-[11px] font-black uppercase tracking-[0.25em] text-primary/80 block">Segurança Patrimonial Ativa</span>
                      <p className="text-[10px] text-muted-foreground">Monitoramento de Ativos VLS &copy; {new Date().getFullYear()}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center md:items-end gap-2">
                    <p className="text-sm font-semibold text-primary">
                      Desenvolvido por <span className="font-black italic text-accent underline decoration-accent/30 underline-offset-4">Valquiria Lemes</span> | Student de IA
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
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}