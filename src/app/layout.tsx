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
              <footer className="py-12 px-10 border-t bg-card/50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Sistema de Alta Segurança Ativo</span>
                  </div>
                  <div className="flex flex-col items-center md:items-end gap-1">
                    <p className="text-sm font-medium text-primary">
                      Desenvolvido por <span className="font-black italic underline decoration-accent/50 underline-offset-4">Valquiria Lemes</span> | Student de IA
                    </p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                      VLS Systems &copy; {new Date().getFullYear()} &mdash; Audit & Governance
                    </p>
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