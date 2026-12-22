'use client';

import { Github, Mail, Linkedin, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const t = useTranslations('Footer');
  const navT = useTranslations('Navigation');

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>Sandeep<span>.R</span></h2>
            <p className={styles.tagline}>{t('Tagline')}</p>
            <div className={styles.socials}>
              <a href="https://github.com/SandeepSandy12345678" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Github"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/sandeep-r-471a8b200/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Linkedin"><Linkedin size={20} /></a>
              <a href="mailto:sandeepkaniyar08@gmail.com" className={styles.socialLink} aria-label="Mail"><Mail size={20} /></a>
            </div>
          </div>

          <div className={styles.links}>
            <h3>{t('QuickLinks')}</h3>
            <ul>
              <li><a href="#home">{navT('Home')}</a></li>
              <li><a href="#about">{navT('About')}</a></li>
              <li><a href="#skills">{navT('Skills')}</a></li>
              <li><a href="#projects">{navT('Projects')}</a></li>
            </ul>
          </div>

          <div className={styles.contact}>
            <h3>{t('GetInTouch')}</h3>
            <p>{t('ContactText')}</p>
            <div className={styles.contactItem}>
              <Mail size={16} />
              <a href="mailto:sandeepkaniyar08@gmail.com" className={styles.inlineLink}>
                sandeepkaniyar08@gmail.com
              </a>
            </div>
            <div className={styles.contactItem}>
              <Phone size={16} />
              <a href="tel:+919739304928" className={styles.inlineLink}>
                +91-9739304928
              </a>
            </div>
            <div className={styles.contactItem}>
              <Linkedin size={16} />
              <a href="https://www.linkedin.com/in/sandeep-r-471a8b200/" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{t('Copyright', { year: currentYear })}</p>
          {/* <p>{t('BuiltWith')}</p> */}
        </div>
      </div>
    </footer>
  );
}
