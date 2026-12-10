// Konsekventa företagsuppgifter (NAP). Ändra endast här.
export const SITE = {
  url: 'https://kontralaw.com',
  name: 'Kontra Law Firm',
  shortName: 'Kontra',
  orgNumber: '556864-4974',
  phoneDisplay: '073-521 52 66',
  phoneE164: '+46735215266',
  email: 'info@kontralaw.com',
  address: {
    careOf: 'c/o Places',
    street: 'Fridhemsgatan 45',
    postalCode: '112 46',
    city: 'Stockholm',
    country: 'SE',
  },
  // Språk som byrån arbetar på. Bekräftas av Kontra före lansering.
  languages: ['sv', 'en', 'ar'],
  logo: '/brand/kontra-law-firm.svg',
  logoPng: '/brand/kontra-law-firm.png',
} as const;

export const PREVIEW = import.meta.env.PUBLIC_PREVIEW === '1';
// Tillfällig adress (t.ex. github.io) innan kontralaw.com är kopplad: inte indexerbar.
export const STAGING = import.meta.env.PUBLIC_STAGING === '1';
