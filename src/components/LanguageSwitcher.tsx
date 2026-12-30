import { useI18n } from '../i18n';
import s from './LanguageSwitcher.module.scss';

const languages = [
  { code: 'pt' as const, label: 'PT', flag: '🇧🇷' },
  { code: 'en' as const, label: 'EN', flag: '🇺🇸' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className={s.wrapper}>
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLocale(lang.code)}
          className={`${s.button} ${locale === lang.code ? s.active : s.inactive}`}
          aria-label={`Switch to ${lang.label}`}
        >
          <span className={s.label}>{lang.label}</span>
          <span className={s.flag}>{lang.flag}</span>
        </button>
      ))}
    </div>
  );
}
