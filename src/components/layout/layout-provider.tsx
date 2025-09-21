
"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { NotificationBar } from '@/components/layout/notification-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { app } from '@/lib/firebase';

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showHeaderFooter = !pathname.startsWith('/authentication') && !pathname.startsWith('/dashboard');
  
  useEffect(() => {
    // This is to initialize the firebase app
  }, []);

  return (
    <>
      {showHeaderFooter && (
        <>
          <NotificationBar />
          <Header />
        </>
      )}
      <main>{children}</main>
      {showHeaderFooter && <Footer />}
    </>
  );
}
