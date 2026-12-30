const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://devpath-website.web.app';
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, Barlow_Condensed } from 'next/font/google';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { ThemeProvider } from '@/components/providers/theme-provider';
import RouteAwareChrome from '@/components/layout/RouteAwareChrome';
import './globals.css';
import { MotionConfig } from 'framer-motion';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
});
const barlowCondensed = Barlow_Condensed({
  weight: ['900'],
  subsets: ['latin'],
  variable: '--font-barlow',
});

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  applicationName: 'DevPath Community',
  manifest: '/manifest.json',
  title: {
    default: 'DevPath Community',
    template: '%s | DevPath Community',
  },
  description:
    'Join 500+ developers accelerating their coding skills through collaboration, open source projects, and an active developer ecosystem.',
  keywords: [
    'DevPath',
    'Coding Community',
    'Developer Community',
    'Open Source',
    'Software Engineering',
    'Web Development',
    'App Development',
  ],
  authors: [{ name: 'DevPath Team' }],
  creator: 'DevPath Community',
  publisher: 'DevPath Community',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: APP_URL,
    title: 'DevPath Community',
    description:
      'Join 500+ developers accelerating their coding skills through collaboration, open source projects, and an active developer ecosystem.',
    siteName: 'DevPath Community',
    images: [
      {
        url: '/DevPath-logo.webp',
        width: 800,
        height: 600,
        alt: 'DevPath Community Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevPath Community',
    description:
      'Join 500+ developers accelerating their coding skills through collaboration, open source projects, and an active developer ecosystem.',
    images: ['/DevPath-logo.webp'],
    creator: '@DevPath_Community',
  },
  icons: {
    icon: '/DevPath-logo.webp',
    apple: '/DevPath-logo.webp',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'DevPath Community',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: '#0ea5e9',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DevPath Community',
  url: APP_URL,
  logo: `${APP_URL}/DevPath-logo.webp`,
  sameAs: [
    'https://twitter.com/DevPath_Community',
    'https://www.linkedin.com/company/devpath-community',
    'https://github.com/devpathindcommunity-india/DevPath-Web',
  ],
  description:
    'A community of developers accelerating their coding skills through collaboration and real projects.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5192400464044260"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${barlowCondensed.variable}`}
        suppressHydrationWarning
      >
        <MotionConfig reducedMotion="user">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <AnimatedBackground />
            <RouteAwareChrome>{children}</RouteAwareChrome>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
