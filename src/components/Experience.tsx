'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Experience.module.css';

export default function Experience() {
  const t = useTranslations('Experience');

  const experiences = [
    {
      company: t('Company'),
      role: t('Role'),
      period: t('Period'),
      description: t('Description'),
      highlights: [
        t('Highlight1'),
        t('Highlight2'),
        t('Highlight3'),
        t('Highlight4')
      ]
    }
  ];

  return (
    <section id="about" className={styles.experience}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            {t.rich('Title', {
              span: t('TitleSpan'),
              highlight: (chunks) => <span>{chunks}</span>
            })}
          </h2>
          <p className={styles.subtitle}>{t('Subtitle')}</p>
        </div>
        
        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <motion.div 
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={styles.item}
            >
              <div className={styles.marker}>
                <Briefcase size={24} />
              </div>
              <div className={`${styles.card} glass`}>
                <div className={styles.top}>
                  <div>
                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                  </div>
                  <div className={styles.period}>
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>
                <p className={styles.description}>{exp.description}</p>
                <div className={styles.highlights}>
                  {exp.highlights.map(item => (
                    <div key={item} className={styles.highlight}>
                      <CheckCircle2 size={16} className={styles.check} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Education Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={styles.item}
          >
            <div className={styles.marker} style={{ background: 'var(--gradient-primary)' }}>
              <GraduationCap size={24} />
            </div>
            <div className={`${styles.card} glass`}>
              <div className={styles.top}>
                <div>
                  <h3>{t('EducationDegree')}</h3>
                  <h4>{t('EducationCollege')}</h4>
                </div>
                <div className={styles.period}>
                  <Calendar size={16} />
                  <span>{t('EducationPeriod')}</span>
                </div>
              </div>
              <p className={styles.description}>
                Bachelor of Computer Application (BCA) graduate with CGPA 7.6, specialized in computer science, software engineering principles, and web application architecture.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
