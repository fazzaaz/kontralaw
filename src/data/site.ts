// Konsekventa företagsuppgifter (NAP). Ändra endast här.
export const SITE = {
  url: 'https://kontralaw.com',
  name: 'Kontra Law Firm',
  shortName: 'Kontra',
  orgNumber: '556864-4974',
  founded: 2011,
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
  logo: '/brand/official/kontra-ordmarke.svg',
  logoPng: '/brand/official/kontra-ordmarke.png',
  // WhatsApp: vanlig direktlänk, ingen extern widget. Besökaren skickar själv meddelandet.
  whatsapp: 'https://wa.me/46735215266',
} as const;

// Förifyllda, korta meddelanden. Inga personuppgifter skickas med länken.
export const WHATSAPP_MESSAGE = {
  sv: 'Hej! Jag skulle vilja ha hjälp med en juridisk fråga.',
  en: 'Hello, I would like help with a legal matter.',
  ar: 'مرحبًا، أرغب في الحصول على مساعدة في مسألة قانونية.',
} as const;

export const WHATSAPP_LABEL = { sv: 'Skriv på WhatsApp', en: 'Message us on WhatsApp', ar: 'راسلنا عبر واتساب' } as const;

export const whatsappHref = (lang: keyof typeof WHATSAPP_MESSAGE = 'sv') =>
  `${SITE.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE[lang])}`;

export const PREVIEW = import.meta.env.PUBLIC_PREVIEW === '1';
// Tillfällig adress (t.ex. github.io) innan kontralaw.com är kopplad: inte indexerbar.
export const STAGING = import.meta.env.PUBLIC_STAGING === '1';
