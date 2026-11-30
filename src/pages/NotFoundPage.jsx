import { useApp } from '../context/AppContext'
import { useRoute } from '../hooks/useRoute'
import { Button } from '../components/ui'

export default function NotFoundPage() {
  const { t } = useApp()
  const { navigate } = useRoute()
  return (
    <div className="page not-found">
      <h1>404</h1>
      <p>{t('errors.notFound')}</p>
      <Button variant="primary" onClick={() => navigate('home', null)}>
        {t('errors.goHome')}
      </Button>
    </div>
  )
}
