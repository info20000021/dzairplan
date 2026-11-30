import { useApp } from '../../context/AppContext'

// LanguageSelector cycles the app language via the AppContext and composes
// `.lang-switcher` / `.lang-switcher__item` from index.css.
// Each item is an aria-pressed button showing the language code (fr / en / ar).

/** @type {React.FC} */
export default function LanguageSelector() {
  const { language, setLanguage, t } = useApp()
  const codes = ['fr', 'en', 'ar']

  return (
    <div className="lang-switcher" aria-label={t('settings.language')}>
      {codes.map((code) => (
        <button
          key={code}
          type="button"
          className="lang-switcher__item"
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
