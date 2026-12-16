'use client';

import { useTranslations } from '@/lib/useTranslations';
import styles from './Awards.module.css';

const AWARD_URL = 'https://www.aranyvallalkozas.eu/company/ramirez-premium-siofok-729328';
const AWARD_LABEL = 'Ramirez Prémium Siófok - Arany Vállalkozás 2026';

export default function Awards() {
  const { t, isLoading } = useTranslations();

  const getText = (key: string, fallback: string) => {
    if (isLoading) return fallback;
    const translated = t(key);
    return translated !== key ? translated : fallback;
  };

  const heading = getText('awards.heading', 'Díjaink és Elismeréseink');
  const title = getText('awards.title', 'Arany Vállalkozás Díj 2026');
  const description = getText(
    'awards.description',
    'Büszkék vagyunk rá, hogy a Ramirez Prémium Siófok elnyerte a 2026-os Arany Vállalkozás díjat.'
  );
  const cta = getText('awards.cta', 'Hivatalos tanúsítvány megtekintése');

  return (
    <section className={styles.section} id="awards" aria-labelledby="awards-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.accentLine} aria-hidden="true" />
          <h2 id="awards-heading" className={styles.heading}>
            {heading}
          </h2>
        </div>

        <div className={styles.showcase}>
          <div className={styles.cardColumn}>
            <a
              href={AWARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={AWARD_LABEL}
              aria-label={`${AWARD_LABEL} — ${cta}`}
              className={styles.awardLink}
            >
              <div className={styles.imageFrame}>
                <img
                  src="/award.jpeg"
                  alt={AWARD_LABEL}
                  title={AWARD_LABEL}
                  className={styles.image}
                  loading="lazy"
                />
              </div>
            </a>
          </div>

          <div className={styles.detailsColumn}>
            <span className={styles.badge}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
              2026
            </span>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <a
              href={AWARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={AWARD_LABEL}
              className={`btn btn-secondary ${styles.ctaBtn}`}
            >
              {cta}
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
