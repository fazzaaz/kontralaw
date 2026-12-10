export const NAV = [
  { href: '/rattsomraden/', label: 'Rättsområden' },
  { href: '/for-vardgivare/', label: 'För vårdgivare' },
  {
    href: '/kunskap-och-nyheter/',
    label: 'Kunskap & nyheter',
    children: [
      { href: '/nyheter-och-analys/', label: 'Nyheter & analys' },
      { href: '/juridisk-kunskap/', label: 'Juridisk kunskap' },
    ],
  },
  { href: '/om-kontra/', label: 'Om Kontra' },
  { href: '/kontakt/', label: 'Kontakt' },
];

// Namnet på den redaktionella sektionen per språk.
export const NEWS_SECTION = {
  sv: { name: 'Nyheter & analys', path: '/nyheter-och-analys/' },
  en: { name: 'Legal Updates & Insights', path: '/en/legal-updates-insights/' },
  ar: { name: 'المستجدات والتحليلات القانونية', path: '/ar/legal-updates/' },
} as const;
