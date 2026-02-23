import type { Metadata } from 'next';
import './globals.css';
import LenisProvider from '@/providers/LenisProvider';
import ScrollSkewProvider from '@/providers/ScrollSkewProvider';

import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'GymForge — Entrená sin límites',
  description:
    'GymForge: el gimnasio de alto rendimiento. Fuerza, cardio y recuperación en un espacio diseñado para ir al máximo. Únete hoy.',
  keywords: ['gimnasio', 'gym', 'fitness', 'entrenamiento', 'fuerza', 'cardio'],
  openGraph: {
    title: 'GymForge — Entrená sin límites',
    description: 'El gimnasio de alto rendimiento. Disciplinas, instalaciones y planes diseñados para ir al máximo.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* Fuentes: Clash Display + Satoshi desde Fontshare */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>
        {/* Proveedor de Lenis smooth scroll */}
        <LenisProvider>
          <ScrollSkewProvider />
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
