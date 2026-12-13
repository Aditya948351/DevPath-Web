'use client';

import { useState } from 'react';

import MaintenanceBlocker from '@/components/layout/MaintenanceBlocker';
import MaintenanceBanner from '@/components/layout/MaintenanceBanner';
import OfflineBanner from '@/components/layout/OfflineBanner';
import Navbar from '@/components/layout/Navbar';
import FooterWrapper from '@/components/layout/FooterWrapper';
import PageWrapper from '@/components/layout/PageWrapper';
import { ToastContainer } from '@/components/ui/ToastContainer';
import SearchModal from '@/components/layout/SearchModal';
import ShortcutLegend from '@/components/layout/ShortcutLegend';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import BackToTop from '@/components/BackToTop';

export default function RouteAwareChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLegendOpen, setLegendOpen] = useState(false);

  useKeyboardShortcuts({
    '?': () => setLegendOpen((prev) => !prev),
    escape: () => setLegendOpen(false),
  });

  return (
    <>
      <OfflineBanner />
      <MaintenanceBanner />
      <Navbar />

      <MaintenanceBlocker>
        <PageWrapper>{children}</PageWrapper>
      </MaintenanceBlocker>

      <FooterWrapper />
      <BackToTop />
      <ToastContainer />
      <SearchModal />
      <ShortcutLegend
        isOpen={isLegendOpen}
        onClose={() => setLegendOpen(false)}
      />
    </>
  );
}
