import RecommendationsCarousel from "../components/RecommendationsCarousel";
import { useI18n } from "../i18n";
import s from "./Recommendations.module.scss";
import g from "../styles/globals.module.scss";

export default function Recommendations() {
  const { t } = useI18n();

  return (
    <section id="recommendations" className={s.recommendations}>
      <div className={g.sectionContainer}>
        <div className={s.header}>
          <h3 className={s.sectionTitle}>{t("recommendations.title")}</h3>
          <p className={s.sectionSubtitle}>{t("recommendations.subtitle")}</p>
        </div>

        <div className={s.carouselWrap}>
          <RecommendationsCarousel recommendations={t("recommendations.items")} />
        </div>

        <div className={s.cta}>
          <a
            href="https://www.linkedin.com/in/lucas-lui-motta/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className={s.linkedinBtn}
          >
            <svg className={s.icon} fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            {t("recommendations.linkedinButton")}
          </a>
        </div>
      </div>
    </section>
  );
}
