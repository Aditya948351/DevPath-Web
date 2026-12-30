import Image from 'next/image';
import { Github } from 'lucide-react';
import logo from '@/assets/logo.webp';
import { siteConfig } from '@/config/siteConfig';
import AppStoreButtons from '../ui/AppStoreButtons';

export default function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-border/60 bg-card/40 backdrop-blur-xl py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-border/50">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={logo}
                alt="DevPath Logo"
                width={36}
                height={36}
                className="rounded-full ring-2 ring-primary/20"
              />
              <span className="font-space font-bold text-2xl text-foreground">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact Us
            </p>
            <a
              aria-label="Email DevPath"
              href={`mailto:${siteConfig.contact.email}`}
              className="text-sm font-medium text-primary hover:underline w-fit"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          {/* Apps */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Get The App
            </p>
            <AppStoreButtons
              variant="footer"
              className="flex-col !items-start"
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-medium text-foreground">
              &copy; 2026 DevPath Bharat Community. All Rights Reserved.
            </p>
            <p>Built with ❤️ by the DevPath Community.</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-xl border border-border/60 bg-background/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
              aria-label="Visit our GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-xl border border-border/60 bg-background/60 flex items-center justify-center text-muted-foreground hover:text-pink-500 hover:border-pink-500/40 transition-all"
              aria-label="Visit our Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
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

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-xl border border-border/60 bg-background/60 flex items-center justify-center text-muted-foreground hover:text-blue-500 hover:border-blue-500/40 transition-all"
              aria-label="Visit our LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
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
