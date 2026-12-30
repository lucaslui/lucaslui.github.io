import ThemeToggle from "../components/ThemeToggle";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useI18n } from "../i18n";
import s from "./Nav.module.scss";
import g from "../styles/globals.module.scss";

export default function Nav() {
  const { t } = useI18n();

  return (
    <nav className={s.nav}>
      <div className={`${s.navInner} ${g.sectionContainer}`}>
        <div className={s.navRow}>
          <h1 className={`${s.navTitle} ${g.gradientText}`}>Lucas Lui Motta</h1>
          <div className={s.navControls}>
            <div className={s.navLinks}>
              <a href="#about" className={s.navLink}>{t("nav.about")}</a>
              <a href="#experience" className={s.navLink}>{t("nav.experience")}</a>
              <a href="#skills" className={s.navLink}>{t("nav.skills")}</a>
              <a href="#projects" className={s.navLink}>{t("nav.projects")}</a>
              <a href="#recommendations" className={s.navLink}>{t("nav.recommendations")}</a>
              <a href="#contact" className={s.navLink}>{t("nav.contact")}</a>
            </div>
            <div className={s.navActions}>
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
