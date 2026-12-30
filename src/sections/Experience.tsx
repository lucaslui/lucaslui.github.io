import Timeline from "../components/Timeline";
import { useI18n } from "../i18n";
import s from "./Experience.module.scss";
import g from "../styles/globals.module.scss";

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className={s.experience}>
      <div className={g.sectionContainer}>
        <h3 className={s.sectionTitle}>{t("experience.title")}</h3>
        <Timeline items={t("experience.timeline")} />
      </div>
    </section>
  );
}
