import { useState } from 'react';
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi';
import styles from './ExperienceTab.module.css';
import { EXPERIENCE_DATA } from '../../data/experience';
import { INTRO_DATA, SKILL_CATEGORIES, type SkillCategory } from '../../data/intro';

const CATEGORIES = Object.keys(SKILL_CATEGORIES) as SkillCategory[];

export default function ExperienceTab() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const visibleSkills = SKILL_CATEGORIES[selectedCategory];

  return (
    <div className={styles.container}>
      {/* Background & Interactive Core Stack moved from Home so Home stays minimalistic */}
      <section className={styles.overviewCard}>
        <p className={styles.overviewBio}>{INTRO_DATA.paragraph2}</p>

        <div className={styles.skillsHeader}>
          <div>
            <h2 className={styles.skillsHeading}>Core Stack &amp; Tooling</h2>
            <p className={styles.skillsSub}>Filter capabilities by domain</p>
          </div>

          <div className={styles.filterGroup} role="group" aria-label="Filter skills by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`${styles.filterPill} ${
                  selectedCategory === category ? styles.filterPillActive : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.skillsList}>
          {visibleSkills.map((skill) => (
            <span key={skill} className={styles.skillChip}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <div className={styles.experienceGrid}>
        {EXPERIENCE_DATA.map((job, index) => (
          <article
            key={job.id}
            className={`${styles.item} ${index === 0 ? styles.itemFeatured : ''}`}
          >
            <div className={styles.header}>
              <div className={styles.titleArea}>
                <h3 className={styles.title}>
                  <span className={styles.roleName}>{job.role}</span>
                  <span className={styles.separator}>·</span>
                  <span className={styles.companyName}>{job.company}</span>
                </h3>
              </div>
              <span className={styles.dateBadge}>
                <FiCalendar className={styles.dateIcon} aria-hidden="true" />
                <span className={styles.date}>{job.date}</span>
              </span>
            </div>

            <ul className={styles.list}>
              {job.bullets.map((bullet, bulletIdx) => (
                <li key={bulletIdx} className={styles.listItem}>
                  <span className={styles.bulletDot} aria-hidden="true" />
                  <span className={styles.bulletText}>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className={styles.cvFooter}>
        <a
          href={INTRO_DATA.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cvLink}
        >
          <span>View Full CV</span>
          <FiArrowUpRight className={styles.cvIcon} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
