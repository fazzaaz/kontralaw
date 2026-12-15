export const NAV = [
  { href: '/rattsomraden/', label: 'Rättsområden' },
  { href: '/for-vardgivare/', label: 'Vårdgivare' },
  {
    href: '/kunskap-och-nyheter/',
    label: 'Aktuellt',
    children: [
      { href: '/nyheter-och-analys/', label: 'Nyheter och juridiska analyser' },
      { href: '/juridisk-kunskap/', label: 'Juridisk kunskap' },
    ],
  },
  { href: '/om-kontra/', label: 'Om oss' },
  { href: '/kontakt/', label: 'Kontakt' },
];

// Namnet på den redaktionella sektionen per språk.
export const NEWS_SECTION = {
  sv: { name: 'Nyheter och juridiska analyser', path: '/nyheter-och-analys/' },
  en: { name: 'Legal Updates & Insights', path: '/en/legal-updates-insights/' },
  ar: { name: 'المستجدات والتحليلات القانونية', path: '/ar/legal-updates/' },
} as const;
