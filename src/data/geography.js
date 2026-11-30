// Algeria geography: 58 wilayas grouped into regions.
// All names are the official French exonyms; Arabic names are provided where
// the official spelling is settled. Codes are the official two-digit wilaya codes.
//
// Region keys: north | center | east | west | south | sahara
export const REGIONS = [
  { key: 'north',  labelKey: 'region.north',  labelFr: 'Nord' },
  { key: 'center', labelKey: 'region.center', labelFr: 'Centre' },
  { key: 'east',   labelKey: 'region.east',   labelFr: 'Est' },
  { key: 'west',   labelKey: 'region.west',   labelFr: 'Ouest' },
  { key: 'south',  labelKey: 'region.south',  labelFr: 'Sud' },
  { key: 'sahara', labelKey: 'region.sahara', labelFr: 'Sahara' },
]

export const WILAYAS = [
  { code: '01', nameFr: 'Adrar',            nameAr: 'أدرار',           region: 'sahara' },
  { code: '02', nameFr: 'Chlef',            nameAr: 'الشلف',           region: 'north' },
  { code: '03', nameFr: 'Laghouat',         nameAr: 'الأغواط',         region: 'sahara' },
  { code: '04', nameFr: "Oum El Bouaghi",   nameAr: 'أم البواقي',       region: 'east' },
  { code: '05', nameFr: 'Batna',            nameAr: 'باتنة',            region: 'east' },
  { code: '06', nameFr: 'Béjaïa',           nameAr: 'بجاية',            region: 'north' },
  { code: '07', nameFr: 'Biskra',           nameAr: 'بسكرة',            region: 'sahara' },
  { code: '08', nameFr: 'Béchar',           nameAr: 'بشار',             region: 'sahara' },
  { code: '09', nameFr: 'Blida',            nameAr: 'البليدة',          region: 'north' },
  { code: '10', nameFr: 'Bouira',           nameAr: 'بويرة',            region: 'north' },
  { code: '11', nameFr: 'Tamanrasset',      nameAr: 'تمنراست',          region: 'sahara' },
  { code: '12', nameFr: 'Tébessa',          nameAr: 'تبسة',             region: 'east' },
  { code: '13', nameFr: 'Tlemcen',          nameAr: 'تلمسان',           region: 'west' },
  { code: '14', nameFr: 'Tiaret',           nameAr: 'تيارت',            region: 'west' },
  { code: '15', nameFr: 'Tizi Ouzou',       nameAr: 'تيزي وزو',         region: 'north' },
  { code: '16', nameFr: 'Alger',            nameAr: 'الجزائر',          region: 'north' },
  { code: '17', nameFr: 'Djelfa',           nameAr: 'الجلفة',           region: 'south' },
  { code: '18', nameFr: 'Jijel',            nameAr: 'جيجل',             region: 'east' },
  { code: '19', nameFr: 'Sétif',            nameAr: 'سطيف',             region: 'east' },
  { code: '20', nameFr: 'Saïda',            nameAr: 'سعيدة',            region: 'west' },
  { code: '21', nameFr: 'Skikda',           nameAr: 'سكيكدة',           region: 'east' },
  { code: '22', nameFr: 'Sidi Bel Abbès',   nameAr: 'سيدي بلعباس',      region: 'west' },
  { code: '23', nameFr: 'Annaba',           nameAr: 'عنابة',            region: 'east' },
  { code: '24', nameFr: 'Guelma',           nameAr: 'قالمة',            region: 'east' },
  { code: '25', nameFr: 'Constantine',      nameAr: 'قسنطينة',          region: 'east' },
  { code: '26', nameFr: 'Médéa',            nameAr: 'المدية',           region: 'north' },
  { code: '27', nameFr: 'Mostaganem',       nameAr: 'مستغانم',          region: 'north' },
  { code: '28', nameFr: "M'Sila",           nameAr: 'المسيلة',          region: 'south' },
  { code: '29', nameFr: 'Mascara',          nameAr: 'معسكر',            region: 'west' },
  { code: '30', nameFr: 'Ouargla',          nameAr: 'ورقلة',             region: 'sahara' },
  { code: '31', nameFr: 'Oran',             nameAr: 'وهران',            region: 'west' },
  { code: '32', nameFr: 'El Bayadh',        nameAr: 'البيضاء',          region: 'south' },
  { code: '33', nameFr: 'Illizi',           nameAr: 'إليزي',            region: 'sahara' },
  { code: '34', nameFr: 'Bordj Bou Arréridj', nameAr: 'برج بوعريريج',  region: 'center' },
  { code: '35', nameFr: 'Boumerdès',        nameAr: 'بومرداس',          region: 'north' },
  { code: '36', nameFr: 'El Tarf',          nameAr: 'الطارف',           region: 'east' },
  { code: '37', nameFr: 'Tindouf',          nameAr: 'تندوف',            region: 'sahara' },
  { code: '38', nameFr: 'Tissemsilt',       nameAr: 'تسمسيلت',          region: 'north' },
  { code: '39', nameFr: 'El Oued',          nameAr: 'الوادي',           region: 'sahara' },
  { code: '40', nameFr: 'Khenchela',        nameAr: 'خنشلة',            region: 'east' },
  { code: '41', nameFr: 'Souk Ahras',       nameAr: 'سوق أهراس',        region: 'east' },
  { code: '42', nameFr: 'Tipaza',           nameAr: 'تي بازة',           region: 'north' },
  { code: '43', nameFr: 'Mila',             nameAr: 'ميلة',             region: 'east' },
  { code: '44', nameFr: 'Aïn Defla',        nameAr: 'عين الدفلى',        region: 'north' },
  { code: '45', nameFr: 'Naâma',            nameAr: 'النعامة',          region: 'south' },
  { code: '46', nameFr: 'Aïn Témouchent',   nameAr: 'عين تموشنت',       region: 'west' },
  { code: '47', nameFr: 'Ghardaïa',         nameAr: 'غرداية',           region: 'sahara' },
  { code: '48', nameFr: 'Relizane',         nameAr: 'غليزان',           region: 'north' },
  { code: '49', nameFr: 'Timimoun',         nameAr: 'تيميمون',          region: 'sahara' },
  { code: '50', nameFr: 'Bordj Badji Mokhtar', nameAr: 'برج باجي مختار', region: 'sahara' },
  { code: '51', nameFr: 'Ouled Djellal',    nameAr: 'أولاد جلال',        region: 'sahara' },
  { code: '52', nameFr: 'Béni Abbès',       nameAr: 'بني عباس',          region: 'sahara' },
  { code: '53', nameFr: 'Touggourt',        nameAr: 'تقرت',             region: 'sahara' },
  { code: '54', nameFr: 'Djanet',           nameAr: 'جانت',              region: 'sahara' },
  { code: '55', nameFr: 'El Menia',         nameAr: 'المنيعة',           region: 'sahara' },
  { code: '56', nameFr: 'In Salah',         nameAr: 'عين صالح',          region: 'sahara' },
  { code: '57', nameFr: 'In Guezzam',       nameAr: 'عين قزام',          region: 'sahara' },
  { code: '58', nameFr: 'Megarine',         nameAr: 'مڨرين',            region: 'sahara' },
]

// Lookup by code -> wilaya object.
export const WILAYA_BY_CODE = Object.fromEntries(WILAYAS.map(w => [w.code, w]))

// All wilayas belonging to a region, in code order.
export function wilayasInRegion(regionKey) {
  return WILAYAS.filter(w => w.region === regionKey)
}

// A wilaya's display name in a given language (falls back to French).
export function wilayaName(wilayaCode, lang = 'fr') {
  const w = WILAYA_BY_CODE[wilayaCode]
  if (!w) return ''
  if (lang === 'ar' && w.nameAr) return w.nameAr
  return w.nameFr
}
