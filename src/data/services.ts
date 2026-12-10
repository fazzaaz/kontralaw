// Beskrivningar för rättsområdessidorna. Allmänna, sakliga formuleringar utan löften om utfall.
// Ändra här för att uppdatera tjänstesidorna.
export type ServiceInfo = { intro: string; help: string[]; audience: string; langs?: string };

export const SERVICES: Record<string, ServiceInfo> = {
  tvistemal: {
    intro: 'Tvistemål är tvister mellan privatpersoner eller företag om till exempel betalning, avtal eller skadestånd. Många tvister kan lösas genom förhandling innan de når domstol. Om det inte går prövas saken i allmän domstol eller, om parterna avtalat om det, genom skiljeförfarande.',
    help: ['Bedömning av din rättsliga position och processrisk', 'Förhandling och förlikning med motparten', 'Stämningsansökan och svaromål', 'Ombud i tingsrätt och hovrätt', 'Skiljeförfarande'],
    audience: 'Privatpersoner och företag',
  },
  migrationsratt: {
    intro: 'Migrationsrätt omfattar reglerna om uppehållstillstånd, arbetstillstånd, familjeåterförening och skydd i Sverige. Migrationsverket fattar besluten i första hand, och de flesta beslut kan överklagas till migrationsdomstol.',
    help: ['Ansökningar om uppehålls- och arbetstillstånd', 'Familjeåterförening', 'Överklagande av Migrationsverkets beslut', 'Ombud i migrationsdomstol'],
    audience: 'Privatpersoner, familjer och arbetsgivare',
    langs: 'Vi tar emot ärenden på svenska, engelska och arabiska.',
  },
  medborgarskap: {
    intro: 'Svenskt medborgarskap kan förvärvas genom ansökan (naturalisation) eller anmälan. Migrationsverket prövar om villkoren är uppfyllda, och ett avslag kan överklagas.',
    help: ['Bedömning av om villkoren för medborgarskap är uppfyllda', 'Ansökan och anmälan om medborgarskap', 'Överklagande av avslagsbeslut'],
    audience: 'Privatpersoner',
    langs: 'Vi tar emot ärenden på svenska, engelska och arabiska.',
  },
  hyresratt: {
    intro: 'Hyresrätt reglerar förhållandet mellan hyresvärd och hyresgäst, bland annat hyrans storlek, uppsägning, besittningsskydd och andrahandsuthyrning. Många tvister prövas i hyresnämnden.',
    help: ['Tvister om uppsägning och besittningsskydd', 'Frågor om hyra och andrahandsuthyrning', 'Ombud i hyresnämnden och domstol'],
    audience: 'Hyresgäster och hyresvärdar',
  },
  'kommersiell-hyresratt': {
    intro: 'Kommersiell hyresrätt gäller hyra av lokaler för verksamhet. Lokalhyresgäster har ett så kallat indirekt besittningsskydd, vilket i vissa fall kan ge rätt till ersättning när hyresvärden säger upp avtalet.',
    help: ['Upprättande och granskning av lokalhyresavtal', 'Uppsägning och villkorsändring', 'Tvister om ersättning vid uppsägning', 'Förhandling med hyresvärd eller hyresgäst'],
    audience: 'Företag, vårdgivare och fastighetsägare',
  },
  fastighetsratt: {
    intro: 'Fastighetsrätt omfattar köp och försäljning av fastigheter, fel i fastighet, servitut och andra frågor kring fast egendom.',
    help: ['Fastighetsköp och köpeavtal', 'Tvister om fel i fastighet', 'Servitut och gränsfrågor'],
    audience: 'Privatpersoner och företag',
  },
  entreprenadratt: {
    intro: 'Entreprenadrätt gäller bygg- och anläggningsprojekt. Avtalen bygger ofta på branschens standardavtal, till exempel AB 04, ABT 06 och ABS 18, som påverkar hur ändringar, fel, förseningar och slutreglering hanteras.',
    help: ['Granskning och förhandling av entreprenadavtal', 'Tvister om ändrings- och tilläggsarbeten', 'Fel, dröjsmål och slutreglering', 'Ombud i domstol och skiljeförfarande'],
    audience: 'Beställare, entreprenörer och privatpersoner',
  },
  familjeratt: {
    intro: 'Familjerätt omfattar frågor om äktenskap, samboskap, bodelning, vårdnad, boende och umgänge.',
    help: ['Äktenskapsförord och samboavtal', 'Bodelning vid skilsmässa eller separation', 'Vårdnad, boende och umgänge', 'Ombud i tingsrätt'],
    audience: 'Privatpersoner',
  },
  arvsratt: {
    intro: 'Arvsrätt reglerar hur kvarlåtenskap fördelas efter ett dödsfall, genom lag eller testamente.',
    help: ['Testamente', 'Arvskifte och boutredning', 'Tvister om arv och laglott'],
    audience: 'Privatpersoner och dödsbon',
  },
  affarsjuridik: {
    intro: 'Affärsjuridik omfattar de rättsliga frågor som uppstår i ett företags verksamhet, från avtal och bolagsfrågor till kommersiella tvister.',
    help: ['Kommersiella avtal', 'Bolagsrätt och aktieägaravtal', 'Kommersiella tvister', 'Internationella affärsfrågor på svenska och engelska'],
    audience: 'Företag och företagare',
  },
};
