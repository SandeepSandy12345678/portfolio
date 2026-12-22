'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import styles from './LanguageSwitcher.module.css';
import { Languages, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'kn', label: 'ಕನ್ನಡ', short: 'KN' }
];

interface LanguageSwitcherProps {
  direction?: 'up' | 'down';
}

export default function LanguageSwitcher({ direction = 'down' }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function onLanguageChange(nextLocale: string) {
    router.replace(pathname, { locale: nextLocale });
    setIsOpen(false);
  }

  const currentLang = languages.find(l => l.code === locale) || languages[0];

  return (
    <div className={styles.wrapper} ref={dropdownRef}>
      <button 
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select Language"
      >
        <Languages size={18} className={styles.icon} />
        <span className={styles.currentCode}>{currentLang.short}</span>
        <ChevronDown size={14} className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`${styles.dropdown} ${styles[direction]} glass`}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`${styles.option} ${locale === lang.code ? styles.activeOption : ''}`}
                onClick={() => onLanguageChange(lang.code)}
              >
                <span className={styles.langLabel}>{lang.label}</span>
                <span className={styles.langCode}>{lang.short}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
