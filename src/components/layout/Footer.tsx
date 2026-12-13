import Image from 'next/image';
import { Github } from 'lucide-react';
import logo from '@/assets/logo.webp';
import styles from './Footer.module.css';
import { siteConfig } from '@/config/siteConfig';
import AppStoreButtons from '../ui/AppStoreButtons';

export default function Footer() {
  return (
    <footer className="w-full mt-auto py-12 border-t border-gray-200 dark:border-border bg-[var(--bg-secondary)]">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* devPath */}
          <div className="flex flex-col gap-3">
            <div className="flex">
              <Image
                src={logo}
                alt="DevPath Logo"
                width={34}
                height={34}
                className="rounded-full"
                style={{ marginRight: '12px' }}
              />
              <p className="font-bold text-3xl text-gray-900 dark:text-white">
                {siteConfig.name}
              </p>
            </div>
            <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Contact us */}
          <div className="flex flex-col gap-3">
            <p className="text-xl font-bold tracking-tighter text-gray-900 dark:text-white">
              CONTACT US
            </p>
            <a
              aria-label="Email DevPath"
              href={`mailto:${siteConfig.contact.email}`}
              className="text-sm text-cyan-400 hover:underline"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          {/* Get the app */}
          <div className="flex flex-col gap-3">
            <p className="text-xl font-bold tracking-tighter text-gray-900 dark:text-white">
              GET THE APP
            </p>
            <AppStoreButtons
              variant="footer"
              className="flex-col !items-start"
            />
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p className="font-semibold text-gray-900 dark:text-gray-300">
            &copy; 2026 DevPath Bharat Community. All Rights Reserved.
          </p>
          <p>
            DevPath&reg; is the official developer growth community dedicated to
            empowering developers across Bharat through learning, collaboration,
            innovation, and open knowledge.
          </p>
          <p>
            The DevPath name, logo, branding, website design, documentation, and
            original content are protected intellectual property of the DevPath
            Bharat Community.
          </p>
          <p>
            Unauthorized use of the DevPath branding, logos, visual identity, or
            impersonation of the official community is prohibited.
          </p>
          <p className="font-medium text-gray-900 dark:text-gray-300">
            Built with ❤️ by the DevPath Community.
          </p>
        </div>
        <div className={styles.bottom}>
          <div className={styles.copyright}></div>

          <div className={styles.socials}>
            {/* GitHub */}
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} hover:scale-110 hover:text-cyan-400 transition-all`}
              aria-label="Visit our GitHub"
            >
              <Github size={20} />
            </a>

            {/* Instagram */}
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} hover:scale-110 hover:text-pink-500 transition-all`}
              aria-label="Visit our Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} hover:scale-110 hover:text-blue-500 transition-all`}
              aria-label="Visit our LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
