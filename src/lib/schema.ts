import { SITE } from '../data/site';
import { t, type Lang } from '../i18n';

// En och samma organisationsnod på hela webbplatsen (refereras via @id).
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function organization(lang: Lang = 'sv') {
  return {
    '@type': 'LegalService',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: t(lang).home.description,
    foundingDate: String(SITE.founded),
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: `${SITE.url}${SITE.logoPng}` },
    image: `${SITE.url}${SITE.logoPng}`,
    email: SITE.email,
    telephone: SITE.phoneE164,
    identifier: { '@type': 'PropertyValue', propertyID: 'Organisationsnummer', value: SITE.orgNumber },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE.address.careOf}, ${SITE.address.street}`,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    },
    areaServed: { '@type': 'Country', name: 'Sverige' },
    knowsLanguage: SITE.languages,
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: SITE.phoneE164, email: SITE.email, availableLanguage: SITE.languages, areaServed: 'SE' },
      { '@type': 'ContactPoint', contactType: 'customer service', name: 'WhatsApp', url: SITE.whatsapp, availableLanguage: SITE.languages, areaServed: 'SE' },
    ],
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: ['sv', 'en', 'ar', 'fa', 'ru'],
    publisher: { '@id': ORG_ID },
  };
}

export function webPage(url: string, name: string, description: string, lang = 'sv', type = 'WebPage') {
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

// Frågorna måste finnas synliga på samma sida.
export function faqPage(url: string, items: string[][], lang: Lang) {
  return {
    '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang, isPartOf: { '@id': `${url}#webpage` },
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
