'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Github, Menu, X } from 'lucide-react';

import logo from '@/assets/logo.webp';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import styles from './Navbar.module.css';
import { useMaintenance } from '@/hooks/useMaintenance';

const navLinks = [{ href: '/', label: 'Home' }];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isMaintenanceMode } = useMaintenance();
  const pathname = usePathname();

  useEffect(() => {
    const handleCloseAll = () => {
      setMobileMenuOpen(false);
    };
    window.addEventListener('close-all-overlays', handleCloseAll);
    return () =>
      window.removeEventListener('close-all-overlays', handleCloseAll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const toggleMobileMenu = () => {
    if (!isMaintenanceMode) {
      setMobileMenuOpen((prev) => !prev);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div
        className={styles.navbarContainer}
        style={{
          top: isMaintenanceMode ? '70px' : '20px',
        }}
      >
        <nav
          className={styles.navbar}
          aria-label="Main navigation"
          style={{
            pointerEvents: isMaintenanceMode ? 'none' : 'auto',
          }}
        >
          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="DevPath home">
            <div className={styles.logoIcon}>
              <Image
                src={logo}
                alt="DevPath Logo"
                width={32}
                height={32}
                className="rounded-full"
                priority
              />
            </div>

            <span className={styles.logoText}>DevPath</span>
          </Link>

          {/* Center Navigation */}
          <div className={styles.navPill}>
            <div className={styles.navLinks}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={styles.navLink}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
          <motion.div className={styles.progressBar} style={{ scaleX }} />

          {/* Actions */}
          <div
            className={styles.actions}
            role="toolbar"
            aria-label="Navbar actions"
          >
            {/* Theme */}
            <ThemeToggle />

            {/* Github */}
            <a
              href="https://github.com/devpathindcommunity-india/DevPath-Web"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconButton}
              aria-label="GitHub Repository"
            >
              <Github size={18} />
            </a>

            {/* Mobile Menu */}
            <button
              className={styles.hamburger}
              onClick={toggleMobileMenu}
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className={styles.backdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
            />

            <motion.div
              className={styles.mobileDrawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className={styles.mobileHeader}>
                <span className="font-bold text-lg text-foreground">
                  Navigation
                </span>

                <button
                  className={styles.mobileClose}
                  onClick={closeMobileMenu}
                  aria-label="Close navigation menu"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className={styles.mobileNav} aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={styles.mobileLink}
                    onClick={closeMobileMenu}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className={styles.mobileActions}>
                <div className={styles.mobileActionRow}>
                  <ThemeToggle />
                  <span>Toggle Theme</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
