// Transport options between and within Algerian wilayas.
// Prices are indicative (whole DZD, reference only — see CURRENCIES).
// Duration is in minutes (typical, traffic/conditions dependent).
export const TRANSPORT_MODES = [
  {
    id: 'train',
    nameFr: 'Train (SNTF)',
    nameAr: 'القطار (السنتف)',
    icon: 'train',
    descriptionFr: 'Lignes principales : Alger ↔ Oran, Constantine, Annaba, Tlemcen, Béjaïa, Sétif.',
    priceEstimate: { min: 500, max: 3000 },
    durationMin: 180,
    coversRegions: ['north', 'center', 'east', 'west'],
    bookable: true,
  },
  {
    id: 'bus',
    nameFr: 'Bus inter-wilayas',
    nameAr: 'حافلات ما بين الولايات',
    icon: 'bus',
    descriptionFr: 'Réseau de cars couvrant la plupart des wilayas, le plus économique.',
    priceEstimate: { min: 400, max: 2500 },
    durationMin: 240,
    coversRegions: ['north', 'center', 'east', 'west', 'south'],
    bookable: true,
  },
  {
    id: 'grand_taxi',
    nameFr: 'Grand taxi collectif',
    nameAr: 'التاكسي الكبير الجماعي',
    icon: 'taxi',
    descriptionFr: 'Taxi 6 à 7 places, départ dès remplissage, flexible et rapide.',
    priceEstimate: { min: 1000, max: 4000 },
    durationMin: 200,
    coversRegions: ['north', 'center', 'east', 'west', 'south'],
    bookable: false,
  },
  {
    id: 'location_voiture',
    nameFr: 'Location de voiture',
    nameAr: 'إيجار سيارة',
    icon: 'car',
    descriptionFr: 'Agences dans les grandes wilayas et aéroptes; liberté d’itinéraire.',
    priceEstimate: { min: 5000, max: 15000 },
    durationMin: null, // per day
    coversRegions: ['north', 'center', 'east', 'west', 'south', 'sahara'],
    bookable: true,
    perDay: true,
  },
  {
    id: 'avion',
    nameFr: 'Vol domestique (Air Algérie)',
    nameAr: 'رحلة داخلية (الخطوط الجزائرية)',
    icon: 'plane',
    descriptionFr: 'Alger ↔ Oran, Constantine, Annaba, Tamanrasset, Djanet, Tindouf.',
    priceEstimate: { min: 8000, max: 30000 },
    durationMin: 90,
    coversRegions: ['north', 'east', 'west', 'sahara'],
    bookable: true,
  },
]

export function transportById(id) {
  return TRANSPORT_MODES.find(t => t.id === id)
}

export function transportForRegion(regionKey) {
  return TRANSPORT_MODES.filter(t => t.coversRegions.includes(regionKey))
}

export const TRANSPORT_TAGS = [
  { key: 'train', labelFr: 'Train' },
  { key: 'bus', labelFr: 'Bus' },
  { key: 'grand_taxi', labelFr: 'Grand taxi' },
  { key: 'location_voiture', labelFr: 'Location voiture' },
  { key: 'avion', labelFr: 'Avion' },
]
