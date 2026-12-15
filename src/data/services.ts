// Texter för rättsområdessidorna (fastställda av byrån 2026-12-15). Ändra inte till marknadsföringsspråk.
// lead = ingress, body = övriga stycken, listHeading + help = punktlista, outro = stycke efter listan.
export type ServiceInfo = { lead: string; body?: string[]; listHeading?: string; help?: string[]; outro?: string };

export const SERVICES: Record<string, ServiceInfo> = {
  tvistemal: {
    lead: 'Vi företräder privatpersoner och företag i civilrättsliga och kommersiella tvister.',
    body: ['Vi hjälper till att bedöma rättsläget, framställa och bemöta krav samt förhandla med motparten. När en tvist inte kan lösas genom förhandling företräder vi våra klienter i domstol.'],
    listHeading: 'Vi bistår bland annat vid',
    help: ['Avtalstvister', 'Fordringstvister', 'Skadeståndskrav', 'Betalningskrav', 'Kommersiella tvister', 'Förlikningsförhandlingar', 'Domstolsprocesser'],
  },
  migrationsratt: {
    lead: 'Vi biträder enskilda och företag i ärenden enligt utlänningslagstiftningen. Vi hjälper till med ansökningar, kompletteringar och överklaganden av Migrationsverkets beslut.',
    listHeading: 'Vi arbetar bland annat med',
    help: ['Uppehållstillstånd', 'Arbetstillstånd', 'Anknytningsärenden', 'Permanent uppehållstillstånd', 'Förlängning av tillstånd', 'Överklaganden', 'Ärenden om återkallelse av tillstånd'],
    outro: 'Vi företräder klienter hos Migrationsverket och i migrationsdomstolarna.',
  },
  medborgarskap: {
    lead: 'Vi erbjuder juridisk rådgivning och biträde i ärenden om svenskt medborgarskap.',
    body: ['Vi hjälper till att bedöma förutsättningarna för medborgarskap, upprätta ansökningar, bemöta kompletteringskrav och överklaga beslut.'],
  },
  hyresratt: {
    lead: 'Vi bistår hyresgäster och hyresvärdar i frågor som rör bostadshyra.',
    listHeading: 'Våra uppdrag omfattar bland annat',
    help: ['Hyresavtal', 'Uppsägningar', 'Besittningsskydd', 'Andrahandsuthyrning', 'Hyresvillkor', 'Överlåtelse av hyresrätt', 'Hyrestvister'],
    outro: 'Vi företräder klienter i hyresnämnden och domstol.',
  },
  'kommersiell-hyresratt': {
    lead: 'Ett lokalhyresavtal kan ha stor ekonomisk betydelse för ett företag. Vi bistår lokalhyresgäster och fastighetsägare vid såväl avtalsförhandlingar som tvister.',
    listHeading: 'Vi arbetar bland annat med',
    help: ['Upprättande och granskning av lokalhyresavtal', 'Förhandling om hyresvillkor', 'Uppsägning och villkorsändring', 'Indirekt besittningsskydd', 'Ersättningsanspråk', 'Överlåtelse av lokalhyresavtal', 'Tvister mellan hyresvärd och hyresgäst'],
  },
  fastighetsratt: {
    lead: 'Vi arbetar med juridiska frågor som rör fastigheter och fastighetsöverlåtelser.',
    body: ['Vi bistår privatpersoner och företag med avtalsgranskning, bedömning av ansvar och företrädande vid tvist.'],
    listHeading: 'Våra uppdrag omfattar bland annat',
    help: ['Fastighetsköp', 'Fel i fastighet', 'Avtal och överlåtelser', 'Servitut och nyttjanderätter', 'Fastighetsrelaterade tvister'],
  },
  entreprenadratt: {
    lead: 'Vi biträder beställare och entreprenörer i frågor som uppstår inför, under och efter ett byggprojekt.',
    body: ['Vi hjälper till med entreprenadavtal, avtalsförhandlingar och bedömning av parternas rättigheter och skyldigheter.'],
    listHeading: 'Vi arbetar bland annat med',
    help: ['Entreprenadavtal', 'Betalningskrav', 'Ändrings- och tilläggsarbeten', 'Fel och brister', 'Förseningar', 'Skadeståndsanspråk', 'Entreprenadtvister'],
  },
  familjeratt: {
    lead: 'Vi erbjuder juridisk rådgivning och biträde i familjerättsliga frågor.',
    body: ['Vi hjälper till med både upprättande av familjerättsliga handlingar och företrädande vid tvister.'],
    listHeading: 'Vi arbetar bland annat med',
    help: ['Vårdnad', 'Boende och umgänge', 'Bodelning', 'Äktenskapsförord', 'Samboavtal', 'Familjerättsliga tvister'],
  },
  arvsratt: {
    lead: 'Vi bistår i juridiska frågor som rör arv, testamenten och dödsbon.',
    listHeading: 'Vi hjälper bland annat till med',
    help: ['Testamenten', 'Bouppteckningar', 'Arvskiften', 'Tolkning av testamenten', 'Laglottsfrågor', 'Förvaltning av dödsbon', 'Arvstvister'],
  },
  affarsjuridik: {
    lead: 'Vi hjälper företag med juridiska frågor som uppstår vid etablering, drift och utveckling av verksamheten.',
    body: ['Vi bistår vid enskilda uppdrag och erbjuder även löpande juridisk rådgivning.'],
    listHeading: 'Våra uppdrag omfattar bland annat',
    help: ['Kommersiella avtal', 'Bolags- och ägarfrågor', 'Aktieägaravtal', 'Samarbetsavtal', 'Avtalsförhandlingar', 'Fordringar och betalningskrav', 'Kommersiella tvister'],
  },
};
