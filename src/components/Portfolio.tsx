'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  const t = useTranslations('Portfolio');

  // Projects ordered:
  // 1. Control Card (Nichirin)
  // 2. Tourism Web App (NDR)
  // 3. Flyer Delivery Management (Telenet)
  // 4. Shelter Management (Hitachi & Telenet)
  // 5. Chancery Booking System (The Chancery Hotel, Bangalore)
  // 6. Multi-Hotel Reservation Platform (Product Development)
  // 7. WordPress CMS (JCCIC, JCCIB, SHI, Chancery, NDR, Naraiseki, Enagic)
  const projects = [
    {
      id: 'control-card',
      type: t('TypeClient'),
      client: t('ClientNichirin'),
      name: t('ProjectMesName'),
      desc: t('ProjectMesDesc'),
      skills: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'PWA', 'Tailwind CSS', 'Axios']
    },
    {
      id: 'tourism-app',
      type: t('TypeClient'),
      client: t('ClientNdr'),
      name: t('ProjectTourismName'),
      desc: t('ProjectTourismDesc'),
      skills: ['React.js', 'Next.js', 'TypeScript', 'Mapbox GL', 'Redux Toolkit', 'Geofencing', 'PWA', 'Tailwind CSS', 'Axios']
    },
    {
      id: 'flyer-system',
      type: t('TypeClient'),
      client: t('ClientTransmieux'),
      name: t('ProjectFlyerName'),
      desc: t('ProjectFlyerDesc'),
      skills: ['JavaScript', 'React.js', 'Next.js', 'PrimeReact', 'SASS', 'ESLint', 'SonarQube', 'Stripe', 'Axios']
    },
    {
      id: 'shelter-system',
      type: t('TypeClients'),
      client: t('ClientHitachiTelenet'),
      name: t('ProjectShelterName'),
      desc: t('ProjectShelterDesc'),
      skills: ['JavaScript', 'React.js', 'Next.js', 'OpenCV', 'PrimeReact', 'Ant Design', 'Axios']
    },
    {
      id: 'chancery-system',
      type: t('TypeClient'),
      client: t('ClientChancery'),
      name: t('ProjectChanceryName'),
      desc: t('ProjectChanceryDesc'),
      skills: ['JavaScript', 'React.js', 'Next.js', 'Redux Toolkit', 'Axios', 'Tailwind CSS']
    },
    {
      id: 'multi-hotel',
      type: t('TypeProduct'),
      client: t('ClientProduct'),
      name: t('ProjectMultiHotelName'),
      desc: t('ProjectMultiHotelDesc'),
      skills: ['JavaScript', 'Vue 3', 'Pinia', 'PrimeVue', 'VeeValidate', 'Axios', 'Tailwind CSS']
    },
    {
      id: 'wordpress-cms',
      type: t('TypeClients'),
      client: t('ClientWordPress'),
      name: t('ProjectWordPressName'),
      desc: t('ProjectWordPressDesc'),
      skills: ['WordPress CMS', 'Elementor', 'ACF', 'Custom Post Types', 'Custom Themes', 'SEO', 'PHP']
    }
  ];

  return (
    <section id="projects" className={styles.portfolio}>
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

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`${styles.card} glass`}
            >
              <div className={styles.cardContent}>
                <div className={styles.clientMeta}>
                  <span className={styles.clientTypeTag}>{project.type}</span>
                  <span className={styles.clientNameText}>{project.client}</span>
                </div>
                <h3>{project.name}</h3>
                <p className={styles.desc}>{project.desc}</p>
                <div className={styles.skills}>
                  {project.skills.map((skill) => (
                    <span key={skill} className={styles.skillTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
