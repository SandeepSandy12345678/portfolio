'use client';

import { motion } from 'framer-motion';
import {
  Layout,
  Code2,
  Layers,
  Sparkles,
  Server,
  Workflow,
  Wrench,
  Globe,
  Briefcase,
  FolderKanban,
  Clock,
  TrendingUp
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Skills.module.css';

export default function Skills() {
  const t = useTranslations('Skills');

  const impactStats = [
    { label: t('Impact1'), icon: <FolderKanban size={20} />, color: '#6366f1' },
    { label: t('Impact2'), icon: <Globe size={20} />, color: '#a855f7' },
    { label: t('Impact3'), icon: <Clock size={20} />, color: '#06b6d4' },
    { label: t('Impact4'), icon: <TrendingUp size={20} />, color: '#10b981' },
  ];

  const skillCategories = [
    {
      id: 'frontend',
      title: t('CatFrontEnd'),
      icon: <Layout size={22} />,
      color: '#3b82f6',
      skills: ['HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Bootstrap']
    },
    {
      id: 'backend-db',
      title: t('CatBackEndDatabase'),
      icon: <Server size={22} />,
      color: '#22c55e',
      skills: ['Node.js', 'Express.js', 'MongoDB (NoSQL)']
    },
    {
      id: 'languages',
      title: t('CatLanguages'),
      icon: <Code2 size={22} />,
      color: '#f59e0b',
      skills: ['JavaScript', 'TypeScript']
    },
    {
      id: 'frameworks',
      title: t('CatFrameworks'),
      icon: <Layers size={22} />,
      color: '#06b6d4',
      skills: ['React.js', 'Next.js', 'Vue 3']
    },
    {
      id: 'ui-libraries',
      title: t('CatUILibraries'),
      icon: <Sparkles size={22} />,
      color: '#8b5cf6',
      skills: ['PrimeReact', 'PrimeVue', 'Ant Design', 'Radix UI', 'shadcn/ui']
    },
    {
      id: 'state-mgmt',
      title: t('CatStateManagement'),
      icon: <Workflow size={22} />,
      color: '#ec4899',
      skills: ['Redux Toolkit', 'Pinia']
    },
    {
      id: 'integration',
      title: t('CatIntegrationTools'),
      icon: <Wrench size={22} />,
      color: '#10b981',
      skills: ['Axios', 'OpenCV', 'Stripe', 'ESLint', 'SonarQube']
    },
    {
      id: 'cms',
      title: t('CatCMS'),
      icon: <Globe size={22} />,
      color: '#f97316',
      skills: ['WordPress CMS', 'Elementor', 'ACF', 'Custom Post Types']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className={styles.skills}>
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

        {/* Impact Highlights Bar */}
        <div className={styles.impactGrid}>
          {impactStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`${styles.impactCard} glass`}
            >
              <div
                className={styles.impactIcon}
                style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
              >
                {stat.icon}
              </div>
              <span className={styles.impactText}>{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={styles.grid}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className={`${styles.card} glass`}
            >
              <div className={styles.categoryInfo}>
                <div
                  className={styles.iconWrapper}
                  style={{ backgroundColor: `${category.color}15`, color: category.color }}
                >
                  {category.icon}
                </div>
                <div className={styles.categoryText}>
                  <h3>{category.title}</h3>
                  {/* <span className={styles.itemCount}>{category.skills.length} technologies</span> */}
                </div>
              </div>
              <div className={styles.skillCloud}>
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={styles.skillBadge}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
