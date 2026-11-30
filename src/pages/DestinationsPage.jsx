import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { useRoute } from '../hooks/useRoute'
import {
  DESTINATIONS,
  DESTINATION_TAGS,
  destinationsByTag,
} from '../data/destinations'
import { Card, Pill, EmptyState, Button } from '../components/ui'
import DestinationMedia from '../components/DestinationMedia'
import { wilayaName } from '../data/geography'
import { formatEstimateRange } from '../utils/currency'

// Destination explorer: free-text search + tag-filter chips over the catalog.
// Results render as destination cards; tapping "Plan" hands off to the Plan flow.
function DestinationCard({ dest, lang, onPlan }) {
  const name = lang === 'ar' ? dest.nameAr : dest.nameFr
  const desc = lang === 'ar' ? dest.descriptionAr : dest.descriptionFr
  const range = formatEstimateRange(dest.priceEstimate.min, dest.priceEstimate.max)

  return (
    <Card className="destination-card">
      <DestinationMedia coverImage={dest.coverImage} alt={name}>
        <h3 className="destination-card__title">{name}</h3>
        <span className="destination-card__region">{wilayaName(dest.wilayaCode, lang)}</span>
      </DestinationMedia>
      <div className="destination-card__body">
        <p className="destination-card__desc">{desc}</p>
        <div className="destination-card__meta">
          {dest.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="badge">{tag}</span>
          ))}
        </div>
      </div>
      <div className="destination-card__footer">
        <span className="currency destination-card__price">{range}</span>
        <Button variant="primary" size="sm" onClick={() => onPlan(dest.id)}>
          {`Plan`}
        </Button>
      </div>
    </Card>
  )
}

export default function DestinationsPage() {
  const { t, language } = useApp()
  const { navigate } = useRoute()
  const [query, setQuery] = useState('')
  const [activeTags, setActiveTags] = useState([])

  const toggleTag = (tag) =>
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]
    )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return DESTINATIONS.filter((d) => {
      const matchesQuery =
        !q ||
        d.nameFr.toLowerCase().includes(q) ||
        d.nameAr.includes(q) ||
        wilayaName(d.wilayaCode).toLowerCase().includes(q)
      const matchesTags =
        activeTags.length === 0 || activeTags.every((tag) => d.tags.includes(tag))
      return matchesQuery && matchesTags
    })
  }, [query, activeTags])

  return (
    <div className="page destinations">
      <h1 className="page__title">{t('pages.destinations.title')}</h1>
      <p className="page__subtitle">{t('pages.destinations.subtitle')}</p>

      <div className="destinations__controls">
        <input
          type="text"
          className="destinations__search"
          placeholder={t('common.search') + '...'}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('common.search')}
        />
        <div className="pill-row">
          {DESTINATION_TAGS.map((tag) => (
            <Pill
              key={tag.key}
              label={tag.labelFr}
              pressed={activeTags.includes(tag.key)}
              onClick={() => toggleTag(tag.key)}
            />
          ))}
          {activeTags.length > 0 && (
            <button
              type="button"
              className="pill pill--reset"
              onClick={() => setActiveTags([])}
            >
              {t('common.reset')}
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <div className="destinations-grid">
          {results.map((d) => (
            <DestinationCard key={d.id} dest={d} lang={language} onPlan={(id) => navigate('plan', id)} />
          ))}
        </div>
      )}
    </div>
  )
}
