import { useApp } from '../context/AppContext'

export default function SettingsPage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.settings.title')}</h1>
      <p className="page__subtitle">{t('pages.settings.subtitle')}</p>
    </div>
  )
}
