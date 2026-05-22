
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
    <html lang="en">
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
              <footer className="py-6 px-8 border-t bg-card/50 text-center md:text-right text-xs text-muted-foreground">
                <p>VLS Systems &copy; {new Date().getFullYear()} &mdash; <span className="italic font-medium text-primary">Valquiria Lemes</span></p>
              </footer>
            </main>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
