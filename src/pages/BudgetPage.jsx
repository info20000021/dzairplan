import { useApp } from '../context/AppContext'
import { EmptyState } from '../components/ui'

export default function BudgetPage() {
  const { t } = useApp()
  return (
    <div className="page">
      <h1>{t('pages.budget.title')}</h1>
      <p className="page__subtitle">{t('pages.budget.subtitle')}</p>
      <EmptyState title={t('common.placeholderSoon')} />
    </div>
  )
}
