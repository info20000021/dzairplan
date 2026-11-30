import { useApp } from '../context/AppContext'

// Standard footer component with copyright notice.
export default function Footer() {
  const { t } = useApp()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>&copy; {new Date().getFullYear()} DzairPlan. {t('footer.rights')}</p>
      </div>
    </footer>
  )
}
