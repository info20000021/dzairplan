// Lodging options across Algeria.
// Prices are per night in whole DZD (indicative, reference only — see CURRENCIES).
// `stars` applies to hotels; omitted for non-rated lodging types.
export const LODGING_TYPES = [
  { key: 'hotel', labelFr: 'Hôtel', labelAr: 'فندق' },
  { key: 'riad', labelFr: 'Riad / maison d’hôtes', labelAr: 'رياض / بيت ضيافة' },
  { key: 'auberge', labelFr: 'Auberge de jeunesse', labelAr: 'شبيبة' },
  { key: 'gite', labelFr: 'Gîte d’étape', labelAr: 'مأوى'},
  { key: 'camping', labelFr: 'Camping', labelAr: 'تخييم' },
]

export const LODGING = [
  {
    id: 'hotel-el-djazair',
    nameFr: 'Hôtel El-Djazair',
    nameAr: 'فندق الجزائر',
    wilayaCode: '16',
    region: 'north',
    type: 'hotel',
    stars: 5,
    priceEstimate: { min: 12000, max: 22000 },
    descriptionFr: 'Hôtel historique d’Alger, jardin et vue sur la baie.',
    amenities: ['wifi', 'piscine', 'restaurant', 'parking'],
  },
  {
    id: 'hotel-sheraton-oran',
    nameFr: 'Sheraton Oran',
    nameAr: 'شيراتون وهران',
    wilayaCode: '31',
    region: 'west',
    type: 'hotel',
    stars: 5,
    priceEstimate: { min: 14000, max: 25000 },
    descriptionFr: 'Hôtel international sur le front de mer d’Oran.',
    amenities: ['wifi', 'piscine', 'restaurant', 'spa', 'parking'],
  },
  {
    id: 'riad-mzab',
    nameFr: 'Riad dans le M’zab',
    nameAr: 'رياض في ميزاب',
    wilayaCode: '47',
    region: 'sahara',
    type: 'riad',
    priceEstimate: { min: 4000, max: 8000 },
    descriptionFr: "Maison d'hôtes traditionnelle à Ghardaïa, cour intérieure et toit-terrasse.",
    amenities: ['wifi', 'petit-dejeuner', 'terrasse'],
  },
  {
    id: 'auberge-tizi-ouzou',
    nameFr: 'Auberge de jeunesse à Tizi Ouzou',
    nameAr: 'نزل للشباب بتيزي وزو',
    wilayaCode: '15',
    region: 'north',
    type: 'auberge',
    priceEstimate: { min: 1500, max: 3000 },
    descriptionFr: 'Hébergement économique en Kabylie, idéal pour la randonnée.',
    amenities: ['wifi', 'cuisine-partagee', 'dortoir'],
  },
  {
    id: 'gite-biskra',
    nameFr: 'Gîte d’étape à Biskra',
    nameAr: 'مأوى ببسكرة',
    wilayaCode: '07',
    region: 'sahara',
    type: 'gite',
    priceEstimate: { min: 2000, max: 4000 },
    descriptionFr: 'Gîte au bord de la palmeraie, accès aux dunes.',
    amenities: ['petit-dejeuner', 'parking'],
  },
  {
    id: 'camping-bejaia',
    nameFr: 'Camping à Béjaïa',
    nameAr: 'تخييم ببجاية',
    wilayaCode: '06',
    region: 'north',
    type: 'camping',
    priceEstimate: { min: 1000, max: 2500 },
    descriptionFr: 'Emplacements face à la mer, cap Carbon à proximité.',
    amenities: ['douche', 'parking'],
  },
]

export function lodgingById(id) {
  return LODGING.find(l => l.id === id)
}

export function lodgingInWilaya(wilayaCode) {
  return LODGING.filter(l => l.wilayaCode === wilayaCode)
}

export function lodgingByType(type) {
  if (!type) return LODGING
  return LODGING.filter(l => l.type === type)
}
