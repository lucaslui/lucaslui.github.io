import { useI18n } from "../i18n";
import s from "./Footer.module.scss";
import g from "../styles/globals.module.scss";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className={s.footer}>
      <div className={g.sectionContainer}>
        <div className={s.row}>
          <p>&copy; {new Date().getFullYear()} Lucas Lui Motta. {t("footer.rights")}</p>
          <div className={s.links}>
            <a href="https://github.com/lucaslui" target="_blank" rel="noopener noreferrer" className={s.link}>GitHub</a>
            <a href="https://www.linkedin.com/in/lucas-lui-motta/" target="_blank" rel="noopener noreferrer" className={s.link}>LinkedIn</a>
            <a href="mailto:lucasluimotta@gmail.com" className={s.link}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
