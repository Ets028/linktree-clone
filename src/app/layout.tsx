import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'LinkTree Clone - Semua Link dalam Satu Tempat',
    template: '%s | LinkTree Clone',
  },
  description: 'Buat halaman link yang menarik dan bagikan semua platform media sosial Anda dalam satu tempat.',
  keywords: ['linktree', 'bio link', 'social media', 'link management', 'portfolio'],
  authors: [{ name: 'LinkTree Clone' }],
  creator: 'LinkTree Clone',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://your-domain.com',
    title: 'LinkTree Clone - Semua Link dalam Satu Tempat',
    description: 'Buat halaman link yang menarik dan bagikan semua platform media sosial Anda dalam satu tempat.',
    siteName: 'LinkTree Clone',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkTree Clone - Semua Link dalam Satu Tempat',
    description: 'Buat halaman link yang menarik dan bagikan semua platform media sosial Anda dalam satu tempat.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={inter.variable}>
      <head />
      <body className={`${inter.className} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}