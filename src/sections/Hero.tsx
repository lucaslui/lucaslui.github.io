import { useI18n } from "../i18n";
import s from "./Hero.module.scss";
import g from "../styles/globals.module.scss";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className={s.hero}>
      <div className={g.sectionContainer}>
        <div className={s.heroContent}>
          <div className={s.heroBadgeWrap}>
            <span className={s.heroBadge}>{t("hero.badge")}</span>
          </div>
          <h2 className={s.heroTitle}>
            {t("hero.title")}
            <br />
            <span className={g.gradientText}>{t("hero.titleHighlight")}</span>
          </h2>
          <p className={s.heroDesc}>{t("hero.description")}</p>
          <div className={s.heroCtas}>
            <a href="#contact" className={s.ctaPrimary}>{t("hero.ctaPrimary")}</a>
            <a
              href="https://www.linkedin.com/in/lucas-lui-motta/"
              target="_blank"
              rel="noopener noreferrer"
              className={s.ctaSecondary}
            >
              {t("hero.ctaSecondary")}
            </a>
          </div>
          <div className={s.heroMeta}>
            <div className={s.heroMetaItem}>
              <svg className={s.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{t("hero.location")}</span>
            </div>
            <div className={s.heroMetaItem}>
              <svg className={s.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{t("hero.currentRole")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
