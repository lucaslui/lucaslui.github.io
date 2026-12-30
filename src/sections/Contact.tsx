import ContactForm from "../components/ContactForm";
import { useI18n } from "../i18n";
import s from "./Contact.module.scss";
import g from "../styles/globals.module.scss";

export default function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className={s.contact}>
      <div className={g.sectionContainer}>
        <div className={s.header}>
          <h3 className={s.title}>{t("contact.title")}</h3>
          <p className={s.desc}>{t("contact.description")}</p>
        </div>

        <div className={s.grid}>
          <div className={s.left}>
            <h4 className={s.formTitle}>{t("contact.form.title")}</h4>
            <div className={s.formWrap}>
              <ContactForm />
            </div>
          </div>

          <div className={s.right}>
            <div className={s.cardBlue}>
              <h4 className={s.cardTitle}>{t("contact.card1.title")}</h4>
              <p className={s.cardDescBlue}>{t("contact.card1.description")}</p>
              <div className={s.cardTags}>
                {["Frontend", "Backend", "Fullstack"].map((item) => (
                  <span key={item} className={s.cardTag}>{item}</span>
                ))}
              </div>
            </div>

            <div className={s.cardPurple}>
              <h4 className={s.cardTitle}>{t("contact.card2.title")}</h4>
              <p className={s.cardDescPurple}>{t("contact.card2.description")}</p>
              <div className={s.cardTags}>
                {["Code Review", "Career", "Best Practices"].map((item) => (
                  <span key={item} className={s.cardTag}>{item}</span>
                ))}
              </div>
            </div>

            <div className={s.infoCard}>
              <h4 className={s.infoCardTitle}>Outras Formas de Contato</h4>
              <div className={s.infoList}>
                <a href="mailto:lucasluimotta@gmail.com" className={s.infoLink}>
                  <div className={s.infoIconWrap}>
                    <svg className={s.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className={s.infoLabel}>Email</p>
                    <p className={s.infoValue}>lucasluimotta@gmail.com</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/lucas-lui-motta" target="_blank" rel="noopener noreferrer" className={s.infoLink}>
                  <div className={s.infoIconWrap}>
                    <svg className={s.infoIcon} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </div>
                  <div>
                    <p className={s.infoLabel}>LinkedIn</p>
                    <p className={s.infoValue}>@lucas-lui-motta</p>
                  </div>
                </a>

                <div className={s.infoStatic}>
                  <div className={s.infoIconWrap}>
                    <svg className={s.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className={s.infoLabel}>Localização</p>
                    <p className={s.infoValue}>{t("contact.locationText")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
