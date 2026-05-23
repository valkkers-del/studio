
import type { Metadata, Viewport } from 'next';
import { Cinzel, Geist, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist'
});

const cinzel = Cinzel({ 
  subsets: ["latin"],
  variable: '--font-cinzel',
  weight: ['400', '500', '600', '700']
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: 'AgroVLS | Monitoramento Agrícola & Inteligência Patrimonial',
  description: 'Sistema premium de monitoramento agrícola em tempo real.',
};

export const viewport: Viewport = {
  themeColor: '#0D120E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${geist.variable} ${cinzel.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
