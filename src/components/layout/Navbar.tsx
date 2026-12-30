'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Github, Menu, X, ArrowUpRight } from 'lucide-react';

import logo from '@/assets/logo.webp';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#events', label: 'Events' },
  { href: '#apps', label: 'Apps' },
  { href: '#verify', label: 'Verify' },
  { href: '#partners', label: 'Partners' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4">
        <nav
          aria-label="Main navigation"
          className={`relative mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'bg-background/85 backdrop-blur-xl border-border/80 shadow-lg shadow-black/10'
              : 'bg-background/60 backdrop-blur-md border-border/50'
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="DevPath home"
            >
              <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-primary/30 group-hover:ring-primary transition-all">
                <Image
                  src={logo}
                  alt="DevPath Logo"
                  width={36}
                  height={36}
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-space text-xl font-bold tracking-tight text-foreground">
                DevPath
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1 rounded-full bg-muted/50 p-1 border border-border/50">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background/80 rounded-full transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              <a
                href="https://github.com/Aditya948351/DevPath-Web"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-background/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                aria-label="GitHub Repository"
              >
                <Github size={17} />
              </a>

              <a
                href="https://linkly.link/2WCTY"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/25 hover:opacity-90 transition-all"
              >
                Join <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-background/60 text-foreground"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <motion.div
            className="h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 via-primary to-purple-500 rounded-b-2xl"
            style={{ scaleX }}
          />
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-20 right-4 left-4 z-50 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-5 shadow-2xl md:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="https://linkly.link/2WCTY"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground"
                >
                  Join Community <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
