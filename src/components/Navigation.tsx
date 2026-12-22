'use client';

import { useState, useEffect } from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Navigation.module.css';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations('Navigation');
  const pathname = usePathname();

  const navItems = [
    { name: t('Home'), href: '#home' },
    { name: t('About'), href: '#about' },
    { name: t('Skills'), href: '#skills' },
    { name: t('Projects'), href: '#projects' },
    { name: t('Contact'), href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when hash changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''} glass`}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logo}>
          Sandeep<span>.R</span>
        </Link>
        
        {/* Desktop Links */}
        <div className={styles.desktopLinks}>
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className={styles.link}>
              {item.name}
            </Link>
          ))}
          <div className={styles.controls}>
            {/* Language switcher temporarily hidden while keeping code preserved */}
            {/* <LanguageSwitcher direction="down" /> */}
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Toggle & Controls */}
        <div className={styles.mobileActions}>
          <button 
            className={`${styles.hamburger} ${isMobileMenuOpen ? styles.hamburgerActive : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className={styles.overlay}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`${styles.sidebar} glass`}
            >
              <div className={styles.sidebarHeader}>
                <span className={styles.logo}>Sandeep<span>.R</span></span>
              </div>
              <div className={styles.sidebarLinks}>
                {navItems.map((item) => (
                  <Link 
                    key={item.name} 
                    href={item.href} 
                    className={styles.sidebarLink}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className={styles.sidebarFooter}>
                {/* <LanguageSwitcher direction="up" /> */}
                <ThemeToggle />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
