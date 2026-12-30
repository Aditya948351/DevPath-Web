import Hero from '@/components/home/Hero';
import { SectionEntrance } from '@/components/ui/SectionEntrance';
import dynamic from 'next/dynamic';
import ErrorBoundary from '@/components/ErrorBoundary';
import CookieConsent from '@/components/CookieConsent';

const Mission = dynamic(() => import('@/components/home/Mission'));
const AppsShowcase = dynamic(() => import('@/components/home/AppsShowcase'));
const UpcomingEventsStrip = dynamic(
  () => import('@/components/home/UpcomingEventsStrip')
);
const ApplyVerification = dynamic(
  () => import('@/components/home/ApplyVerification')
);
const CodingNews = dynamic(() => import('@/components/home/CodingNews'));
const PastCollaborations = dynamic(
  () => import('@/components/home/PastCollaborations')
);
const Sponsors = dynamic(() => import('@/components/home/Sponsors'));

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />

      <ErrorBoundary>
        <SectionEntrance>
          <UpcomingEventsStrip />
        </SectionEntrance>

        <SectionEntrance>
          <Mission />
        </SectionEntrance>

        <SectionEntrance>
          <AppsShowcase />
        </SectionEntrance>

        <SectionEntrance>
          <ApplyVerification />
        </SectionEntrance>

        <SectionEntrance>
          <div id="news">
            <CodingNews />
          </div>
        </SectionEntrance>

        <SectionEntrance>
          <div id="partners">
            <PastCollaborations />
            <Sponsors />
          </div>
        </SectionEntrance>
      </ErrorBoundary>

      <CookieConsent />
    </main>
  );
}
