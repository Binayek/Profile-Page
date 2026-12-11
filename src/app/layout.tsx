import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import AuthProvider from '@/components/providers/AuthProvider';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from '@vercel/speed-insights/next';


export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ),
  title: {
    default: "Binayek Banstola",
    template: `%s | Binayek Banstola`,
  },
  description: 'A personal portfolio website showcasing projects and skills by Binayek Banstola, a computer engineering student from Nepal.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: "Binayek Banstola's Portfolio",
    description: 'A personal portfolio website showcasing projects and skills by Binayek Banstola, a computer engineering student from Nepal.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Binayek Banstola',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Binayek Banstola's Portfolio",
    description: 'A personal portfolio website showcasing projects and skills by Binayek Banstola, a computer engineering student from Nepal.',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          GeistSans.variable,
          GeistMono.variable,
          'min-h-screen bg-background font-sans antialiased'
        )}
        suppressHydrationWarning
      >
        <AuthProvider>
          <Toaster richColors />
          {children}
        </AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}