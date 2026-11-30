// Activities and experiences across Algeria.
// Prices are per person in whole DZD (indicative, reference only — see CURRENCIES).
// Duration is in hours.
export const ACTIVITIES = [
  {
    id: 'randonnee-hoggar',
    nameFr: 'Randonnée dans le Hoggar',
    nameAr: 'مشي في الهقار',
    wilayaCode: '11',
    region: 'sahara',
    descriptionFr: 'Trek de plusieurs jours dans le massif du Hoggar avec nuit sous tente.',
    durationHours: 48,
    priceEstimate: { min: 15000, max: 30000 },
    tags: ['nature', 'aventure', 'désert'],
    season: ['octobre', 'novembre', 'décembre', 'janvier', 'février', 'mars'],
  },
  {
    id: 'excursion-tassili',
    nameFr: 'Excursion 4x4 dans le Tassili',
    nameAr: 'رحلة 4x4 في تاسيلي',
    wilayaCode: '54',
    region: 'sahara',
    descriptionFr: 'Gravures rupestres, arches de roche et paysages lunaires avec guide.',
    durationHours: 8,
    priceEstimate: { min: 8000, max: 15000 },
    tags: ['nature', 'histoire', 'aventure'],
    season: ['octobre', 'novembre', 'décembre', 'janvier', 'février', 'mars'],
  },
  {
    id: 'visite-ksour-mzab',
    nameFr: 'Visite des ksour du M’zab',
    nameAr: 'زيارة قصور ميزاب',
    wilayaCode: '47',
    region: 'sahara',
    descriptionFr: 'Circuit dans les cinq ksour de Ghardaïa, patrimoine mondial.',
    durationHours: 4,
    priceEstimate: { min: 2000, max: 4000 },
    tags: ['culture', 'histoire'],
    season: null,
  },
  {
    id: 'plages-oran',
    nameFr: 'Journée plage à Oran',
    nameAr: 'يوم شاطئ بوهران',
    wilayaCode: '31',
    region: 'west',
    descriptionFr: 'Détente sur les plages d’Aïn El Turk et des Andalouses.',
    durationHours: 6,
    priceEstimate: { min: 1000, max: 3000 },
    tags: ['mer', 'détente'],
    season: ['juin', 'juillet', 'aout', 'septembre'],
  },
  {
    id: 'visite-timgad',
    nameFr: 'Visite du site romain de Timgad',
    nameAr: 'زيارة موقع تمقاد الروماني',
    wilayaCode: '05',
    region: 'east',
    descriptionFr: 'Colonnades, arc de Trajan et théâtre romain dans les Aurès.',
    durationHours: 3,
    priceEstimate: { min: 1500, max: 3000 },
    tags: ['culture', 'histoire'],
    season: null,
  },
  {
    id: 'bains-thermaux-guelma',
    nameFr: 'Bains thermaux à Guelma',
    nameAr: 'الحمامات المعدنية بقالمة',
    wilayaCode: '24',
    region: 'east',
    descriptionFr: 'Sources d’eau chaude naturelles et détente.',
    durationHours: 3,
    priceEstimate: { min: 1000, max: 2500 },
    tags: ['détente', 'nature'],
    season: null,
  },
  {
    id: 'museum-bardo',
    nameFr: 'Musée national du Bardo, Alger',
    nameAr: 'المتحف الوطني للباردو، الجزائر',
    wilayaCode: '16',
    region: 'north',
    descriptionFr: 'Archéologie et ethnographie algériennes dans une villa mauresque.',
    durationHours: 2,
    priceEstimate: { min: 500, max: 1000 },
    tags: ['culture', 'ville'],
    season: null,
  },
  {
    id: 'mechoui-kabylie',
    nameFr: 'Dîner méchoui en Kabylie',
    nameAr: 'عشاء المشوي في القبايل',
    wilayaCode: '15',
    region: 'north',
    descriptionFr: 'Spécialité de mouton rôti et musique traditionnelle dans un village.',
    durationHours: 3,
    priceEstimate: { min: 2500, max: 5000 },
    tags: ['culture', 'détente'],
    season: null,
  },
]

export function activityById(id) {
  return ACTIVITIES.find(a => a.id === id)
}

export function activitiesInWilaya(wilayaCode) {
  return ACTIVITIES.filter(a => a.wilayaCode === wilayaCode)
}

export function activitiesByTag(tag) {
  if (!tag) return ACTIVITIES
  return ACTIVITIES.filter(a => a.tags.includes(tag))
}

export const ACTIVITY_TAGS = [
  { key: 'nature', labelFr: 'Nature' },
  { key: 'aventure', labelFr: 'Aventure' },
  { key: 'désert', labelFr: 'Désert' },
  { key: 'culture', labelFr: 'Culture' },
  { key: 'histoire', labelFr: 'Histoire' },
  { key: 'mer', labelFr: 'Mer' },
  { key: 'détente', labelFr: 'Détente' },
  { key: 'ville', labelFr: 'Ville' },
]
