// Konsekventa företagsuppgifter (NAP). Ändra endast här.
export const SITE = {
  url: 'https://kontralaw.com',
  name: 'Kontra Law Firm',
  shortName: 'Kontra',
  orgNumber: '556864-4974',
  founded: 2011,
  phoneDisplay: '079 342 49 77',
  phoneInternational: '+46 79 342 49 77',
  phoneE164: '+46793424977',
  email: 'info@kontralaw.com',
  address: {
    careOf: 'c/o Places',
    street: 'Fridhemsgatan 45',
    postalCode: '112 46',
    city: 'Stockholm',
    country: 'SE',
  },
  // Språk som byrån arbetar på. Bekräftas av Kontra före lansering.
  languages: ['sv', 'en', 'ar', 'fa', 'ru'],
  logo: '/brand/official/kontra-ordmarke.svg',
  logoPng: '/brand/official/kontra-ordmarke.png',
  // WhatsApp: vanlig direktlänk, ingen extern widget. Besökaren skickar själv meddelandet.
  whatsapp: 'https://wa.me/46793424977',
} as const;

export const PREVIEW = import.meta.env.PUBLIC_PREVIEW === '1';
// Tillfällig adress (t.ex. github.io) innan kontralaw.com är kopplad: inte indexerbar.
export const STAGING = import.meta.env.PUBLIC_STAGING === '1';
