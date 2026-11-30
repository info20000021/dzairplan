import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/ui'

export default function ExplorePage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.explore.title')}</h1>
      <p className="page__subtitle">{t('pages.explore.subtitle')}</p>
      <EmptyState title={t('common.placeholderSoon')} />
    </div>
  )
}
