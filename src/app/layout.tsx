
"use client";
import type { Metadata } from 'next';
import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { NotificationBar } from '@/components/layout/notification-bar';
import './globals.css';
import { useEffect } from 'react';
import { app } from '@/lib/firebase';

// export const metadata: Metadata = {
//   title: 'PINDVD | Global Branding Agency',
//   description:
//     'PINDVD is the leading global branding agency for positioning, scaling, and reinventing companies in the tech and innovation space.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const showHeaderFooter =
    !pathname.startsWith('/authentication') && !pathname.startsWith('/dashboard');

  useEffect(() => {
    // This is to initialize the firebase app
  }, []);

  return (
    <html lang="en">
      <head>
        <title>PINDVD | Global Branding Agency</title>
        <meta name="description" content="PINDVD is the leading global branding agency for positioning, scaling, and reinventing companies in the tech and innovation space." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {showHeaderFooter && (
          <>
            <NotificationBar />
            <Header />
          </>
        )}
        <main>{children}</main>
        {showHeaderFooter && <Footer />}
        <Toaster />
      </body>
    </html>
  );
}
