import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useI18n } from '../i18n';
import s from './ContactForm.module.scss';

export default function ContactForm() {
  const { t } = useI18n();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'freelance',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_AUTOREPLY_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSubmitStatus('success');
      setFormData({ name: '', email: '', service: 'freelance', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={s.form}>
      <div className={s.fieldGrid}>
        <div>
          <label htmlFor="name" className={s.label}>{t('contact.form.name')} *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className={s.input}
            placeholder={t('contact.form.namePlaceholder')}
          />
        </div>
        <div>
          <label htmlFor="email" className={s.label}>{t('contact.form.email')} *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className={s.input}
            placeholder={t('contact.form.emailPlaceholder')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={s.label}>{t('contact.form.service')} *</label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          required
          className={s.select}
        >
          <option value="freelance">{t('contact.form.serviceFreelance')}</option>
          <option value="mentoring">{t('contact.form.serviceMentoring')}</option>
          <option value="consulting">{t('contact.form.serviceConsulting')}</option>
          <option value="other">{t('contact.form.serviceOther')}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={s.label}>{t('contact.form.message')} *</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          rows={6}
          className={s.textarea}
          placeholder={t('contact.form.messagePlaceholder')}
        />
      </div>

      {submitStatus === 'success' && (
        <div className={s.successBanner}>
          <svg className={s.successIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className={s.successText}>{t('contact.form.successMessage')}</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className={s.errorBanner}>
          <svg className={s.errorIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className={s.errorText}>{t('contact.form.errorMessage')}</p>
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className={s.submitBtn}>
        {isSubmitting ? (
          <>
            <svg className={s.spinIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle className={s.spinCircle} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className={s.spinPath} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {t('contact.form.sending')}
          </>
        ) : (
          <>
            <svg className={s.sendIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {t('contact.form.submit')}
          </>
        )}
      </button>
    </form>
  );
}
