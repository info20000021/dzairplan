import { useApp } from '../context/AppContext'
import { useRoute } from '../hooks/useRoute'
import { EmptyState } from '../components/ui'
import { destinationById } from '../data/destinations'
import { wilayaName } from '../data/geography'
import { formatEstimateRange } from '../utils/currency'

export default function PlanPage() {
  const { t, language } = useApp()
  const { params } = useRoute()
  const destination = destinationById(params.id)

  if (!destination) {
    return (
      <div className="page plan">
        <h1 className="page__title">{t('pages.plan.title')}</h1>
        <p className="page__subtitle">{t('pages.plan.subtitle')}</p>
        <EmptyState title={t('common.placeholderSoon')} />
      </div>
    )
  }

  const name = language === 'ar' ? destination.nameAr : destination.nameFr
  const description = language === 'ar' ? destination.descriptionAr : destination.descriptionFr
  const wilaya = wilayaName(destination.wilayaCode, language)
  const priceRange = formatEstimateRange(destination.priceEstimate.min, destination.priceEstimate.max)

  return (
    <div className="page plan">
      <h1 className="page__title">{name}</h1>
      <p className="page__subtitle">{wilaya}</p>
      <div className="plan__content">
        <p>{description}</p>
        <div className="plan__details">
          <p><strong>{t('common.category')}:</strong> {destination.category}</p>
          <p><strong>{t('common.duration')}:</strong> {destination.duration}</p>
          <p><strong>{t('common.priceEstimate')}:</strong> {priceRange}</p>
        </div>
      </div>
    </div>
  )
}
