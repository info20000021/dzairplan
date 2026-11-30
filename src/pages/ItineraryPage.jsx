import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/ui'

export default function ItineraryPage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.itinerary.title')}</h1>
      <p className="page__subtitle">{t('pages.itinerary.subtitle')}</p>
      <EmptyState title={t('common.placeholderSoon')} />
    </div>
  )
}
