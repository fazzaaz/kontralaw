// Rättsområden. id används i artiklarnas metadata (area) och i webbadresser.
// Brottmål ingår medvetet inte.
export type Area = { id: string; name: string; group: string; path: string };

export const GROUPS = [
  'Tvister och civilrätt',
  'Migration och medborgarskap',
  'Fastighet, hyra och entreprenad',
  'Familj och arv',
  'Affärsjuridik',
  'Vårdgivare och tandvård',
] as const;

export const GROUP_INTRO: Record<string, string> = {
  'Tvister och civilrätt': 'Från förhandling och förlikning till ombud i domstol och skiljeförfarande.',
  'Migration och medborgarskap': 'Uppehållstillstånd, familjeåterförening, medborgarskap och överklaganden.',
  'Fastighet, hyra och entreprenad': 'Bostads- och lokalhyra, fastighetsköp och bygg- och entreprenadtvister.',
  'Familj och arv': 'Bodelning, vårdnad, testamente och arvskifte.',
  'Affärsjuridik': 'Avtal, bolagsfrågor och kommersiella tvister för företag.',
  'Vårdgivare och tandvård': 'Återkrav från Försäkringskassan, tandvårdsstöd och tillsyn.',
};

export const AREAS: Area[] = [
  { id: 'tvistemal', name: 'Tvistemål och civilrätt', group: 'Tvister och civilrätt', path: '/rattsomraden/tvistemal/' },
  { id: 'migrationsratt', name: 'Migrationsrätt', group: 'Migration och medborgarskap', path: '/rattsomraden/migrationsratt/' },
  { id: 'medborgarskap', name: 'Medborgarskap', group: 'Migration och medborgarskap', path: '/rattsomraden/medborgarskap/' },
  { id: 'hyresratt', name: 'Hyresrätt', group: 'Fastighet, hyra och entreprenad', path: '/rattsomraden/hyresratt/' },
  { id: 'kommersiell-hyresratt', name: 'Kommersiell hyresrätt', group: 'Fastighet, hyra och entreprenad', path: '/rattsomraden/kommersiell-hyresratt/' },
  { id: 'fastighetsratt', name: 'Fastighetsrätt', group: 'Fastighet, hyra och entreprenad', path: '/rattsomraden/fastighetsratt/' },
  { id: 'entreprenadratt', name: 'Entreprenadrätt', group: 'Fastighet, hyra och entreprenad', path: '/rattsomraden/entreprenadratt/' },
  { id: 'familjeratt', name: 'Familjerätt', group: 'Familj och arv', path: '/rattsomraden/familjeratt/' },
  { id: 'arvsratt', name: 'Arvsrätt', group: 'Familj och arv', path: '/rattsomraden/arvsratt/' },
  { id: 'affarsjuridik', name: 'Affärsjuridik', group: 'Affärsjuridik', path: '/rattsomraden/affarsjuridik/' },
  { id: 'vardgivarjuridik', name: 'Vårdgivarjuridik', group: 'Vårdgivare och tandvård', path: '/for-vardgivare/' },
  { id: 'tandvardsjuridik', name: 'Tandvårdsjuridik', group: 'Vårdgivare och tandvård', path: '/for-vardgivare/tandvard/' },
  { id: 'aterkrav-tandvard', name: 'Återkrav från Försäkringskassan inom tandvården', group: 'Vårdgivare och tandvård', path: '/for-vardgivare/aterkrav/' },
];

export const AREA_IDS = AREAS.map((a) => a.id) as [string, ...string[]];
export const areaById = (id: string) => AREAS.find((a) => a.id === id);
