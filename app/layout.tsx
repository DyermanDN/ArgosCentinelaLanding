import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ARGOS Centinela | Control inteligente de contratistas',
  description:
    'ARGOS Centinela automatiza la validación documental, el control de acceso y el cumplimiento SST de tus contratistas.',
  openGraph: {
    title: 'ARGOS Centinela | Control inteligente de contratistas',
    description: 'Documentación, accesos y cumplimiento SST en una sola plataforma.',
    type: 'website',
    images: [{ url: '/assets/banner-argos.png', width: 800, height: 749, alt: 'ARGOS Centinela - Control inteligente de contratistas' }],
  },
  icons: { icon: '/assets/argos-logo.png' },
  icons: { icon: '/assets/argos-logo.png' },
  twitter: {
    card: 'summary_large_image',
    title: 'ARGOS Centinela | Control inteligente de contratistas',
    description: 'Documentación, accesos y cumplimiento SST en una sola plataforma.',
    images: ['/assets/banner-argos.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
