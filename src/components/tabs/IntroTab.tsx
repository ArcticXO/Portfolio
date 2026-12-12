import {
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import type { Tab } from '../../types';
import styles from './IntroTab.module.css';
import { INTRO_DATA, BENTO_METRICS } from '../../data/intro';
import ProfilePicture from '../ProfilePicture';
import CtaButton from '../CtaButton';

interface IntroTabProps {
  onNavigateTab?: (tab: Tab) => void;
}

export default function IntroTab({ onNavigateTab }: IntroTabProps) {
  return (
    <div className={styles.bentoGrid}>
      {/* Tile 1: Minimalistic Crystal Clear Glass Hero Card */}
      <section className={styles.heroCard}>
        <div className={styles.heroTop}>
          <ProfilePicture />
          <div className={styles.heroMeta}>
            <span className={styles.locationBadge}>
              <FiMapPin className={styles.badgeIcon} aria-hidden="true" />
              <span>Manchester │ London, UK</span>
            </span>
            <a href={`mailto:${INTRO_DATA.email}`} className={styles.emailTag}>
              {INTRO_DATA.email}
            </a>
          </div>
        </div>

        <p className={styles.paragraph}>
          {INTRO_DATA.paragraph1}{' '}
          {INTRO_DATA.highlightUrl ? (
            <a
              href={INTRO_DATA.highlightUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.highlightLink}
            >
              <span>{INTRO_DATA.highlight}</span>
              <FiArrowUpRight className={styles.highlightIcon} aria-hidden="true" />
            </a>
          ) : (
            <span className={styles.highlight}>{INTRO_DATA.highlight}</span>
          )}
          .
        </p>

        <div className={styles.actionContainer}>
          <div className={styles.ctaGroup}>
            <CtaButton href={`mailto:${INTRO_DATA.email}`}>
              <FiMail aria-hidden="true" />
              <span>Email Me</span>
            </CtaButton>
            <CtaButton
              href={INTRO_DATA.cvUrl}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View CV</span>
              <FiArrowUpRight aria-hidden="true" />
            </CtaButton>
          </div>

          <div className={styles.linksContainer}>
            {INTRO_DATA.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={styles.link}
                title={link.label}
              >
                {link.icon === 'github' && (
                  <FiGithub className={styles.linkIcon} aria-hidden="true" />
                )}
                {link.icon === 'linkedin' && (
                  <FiLinkedin className={styles.linkIcon} aria-hidden="true" />
                )}
                {link.icon === 'mail' && <FiMail className={styles.linkIcon} aria-hidden="true" />}
                {link.icon === 'arrow-up-right' && (
                  <FiArrowUpRight className={styles.linkIcon} aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tile 2: Tinted Refractive Glass Current Role Spotlight */}
      <section className={styles.spotlightCard}>
        <div className={styles.spotlightContent}>
          <span className={styles.spotlightKicker}>CURRENT · JUN 2026 — PRESENT</span>
          <h2 className={styles.spotlightTitle}>Automation Engineer</h2>
          <p className={styles.spotlightCompany}>RealityMine</p>
          <p className={styles.spotlightDesc}>
            Mobile test suites, device farm infrastructure, and CI/CD automation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab?.('Experience')}
          className={styles.spotlightAction}
        >
          <span>Explore Experience</span>
          <FiArrowRight className={styles.spotlightIcon} aria-hidden="true" />
        </button>
      </section>

      {/* Tile 3 & 4: Minimal Recessed Smoked Glass Quick-Overview Tiles */}
      {BENTO_METRICS.map((metric) => (
        <button
          key={metric.label}
          type="button"
          onClick={() => onNavigateTab?.(metric.targetTab)}
          className={styles.metricCard}
        >
          <div className={styles.metricTop}>
            <span className={styles.metricLabel}>{metric.label}</span>
            <FiArrowRight className={styles.metricArrow} aria-hidden="true" />
          </div>
          <div className={styles.metricBody}>
            <span className={styles.metricValue}>{metric.value}</span>
            <span className={styles.metricSub}>{metric.sub}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
