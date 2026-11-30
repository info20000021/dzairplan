import { useApp } from '../context/AppContext'
import { useRoute } from '../hooks/useRoute'
import { Button, Input } from '../components/ui'
import { DESTINATIONS, DESTINATION_COLLECTIONS } from '../data/destinations'
import { wilayaName } from '../data/geography'
import DestinationMedia from '../components/DestinationMedia'
import Footer from '../components/Footer'

export default function HomePage() {
  const { t, language } = useApp()
  const { navigate } = useRoute()

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero__inner">
          <h1 className="hero__headline">Discover Algeria. Experience a thousand journeys.</h1>
          <p className="hero__subtitle">{t('pages.home.subtitle')}</p>
          <div className="hero__search">
            <Input
              type="text"
              placeholder={t('common.search') + '...'}
              className="hero__search-input"
            />
            <Button variant="primary" onClick={() => navigate('destinations', null)}>
              {t('common.search')}
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <h2 className="section__title">Curated Collections</h2>
          <div className="collections-grid">
            {DESTINATION_COLLECTIONS.slice(0, 4).map((col) => (
              <div key={col.key} className="collection-card">
                <h3>{language === 'ar' ? col.titleAr : col.titleFr}</h3>
                <p>{language === 'ar' ? col.descAr : col.descFr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__inner">
          <h2 className="section__title">Popular Destinations</h2>
          <div className="destinations-grid">
            {DESTINATIONS.slice(0, 3).map((dest) => (
              <div key={dest.id} className="destination-card">
                <DestinationMedia coverImage={dest.coverImage} alt={language === 'ar' ? dest.nameAr : dest.nameFr}>
                  <h3>{language === 'ar' ? dest.nameAr : dest.nameFr}</h3>
                  <p>{wilayaName(dest.wilayaCode, language)}</p>
                </DestinationMedia>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
