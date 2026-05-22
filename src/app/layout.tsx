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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent/30 selection:text-accent-foreground">
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <main className="flex-1 flex flex-col min-w-0">
              <div className="flex-1 p-4 md:p-8">
                {children}
              </div>
              <footer className="py-8 px-8 border-t bg-card/50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">SISTEMA DE ALTA SEGURANÇA</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">
                    VLS Systems &copy; {new Date().getFullYear()} &mdash; <span className="italic font-bold text-primary underline underline-offset-4 decoration-accent/30">Valquiria Lemes</span>
                  </p>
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
