import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/ui'

export default function TripsPage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.trips.title')}</h1>
      <p className="page__subtitle">{t('pages.trips.subtitle')}</p>
      <EmptyState title={t('common.placeholderSoon')} />
    </div>
  )
}
