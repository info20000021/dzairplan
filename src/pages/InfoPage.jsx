import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/ui'

export default function InfoPage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.info.title')}</h1>
      <p className="page__subtitle">{t('pages.info.subtitle')}</p>
      <EmptyState title={t('common.placeholderSoon')} />
    </div>
  )
}
