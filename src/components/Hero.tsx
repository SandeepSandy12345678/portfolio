'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code, Layout } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Hero.module.css';

export default function Hero() {
  const t = useTranslations('Hero');

  return (
    <section id="home" className={styles.hero}>
      <div className={`${styles.container} container`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.content}
        >
          <span className={styles.badge}>{t('Badge')}</span>
          <h1 className={styles.title}>
            {t.rich('Title', {
              span: t('TitleSpan'),
              highlight: (chunks) => <span className={styles.highlight}>{chunks}</span>,
              lineBreak: () => <br />
            })}
          </h1>
          <p className={styles.description}>
            {t.rich('Description', {
              name: 'Sandeep R',
              company: 'Nichi-in Software Solutions Pvt. Ltd',
              years: '4.8 years',
              bold: (chunks) => <strong>{chunks}</strong>
            })}
          </p>
          <div className={styles.cta}>
            <a href="#projects" className={styles.primaryBtn}>
              {t('ViewWork')} <ArrowRight className={styles.icon} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              {t('ContactMe')}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={styles.visual}
        >
          <div className={styles.orb}></div>
          <div className={`${styles.card} glass`}>
            <div className={styles.cardHeader}>
              <Code className={styles.cardIcon} />
              <span>{t('VisualCard1')}</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.line}></div>
              <div className={styles.line} style={{ width: '60%' }}></div>
              <div className={styles.line} style={{ width: '80%' }}></div>
            </div>
          </div>
          <div className={`${styles.card} ${styles.card2} glass`}>
            <Layout className={styles.cardIcon} />
            <span>{t('VisualCard2')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
