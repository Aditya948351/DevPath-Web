'use client';

import OfflineBanner from '@/components/layout/OfflineBanner';
import Navbar from '@/components/layout/Navbar';
import FooterWrapper from '@/components/layout/FooterWrapper';
import PageWrapper from '@/components/layout/PageWrapper';
import BackToTop from '@/components/BackToTop';

export default function RouteAwareChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <OfflineBanner />
      <Navbar />
      <PageWrapper>{children}</PageWrapper>
      <FooterWrapper />
      <BackToTop />
    </>
  );
}
