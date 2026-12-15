// Texter för rättsområdessidorna. Allmänna och sakliga, utan löften om utfall.
export type ServiceInfo = { intro: string; help: string[]; audience: string; langs?: string };

const LANGS = 'Vi tar emot ärenden på svenska, engelska och arabiska.';

export const SERVICES: Record<string, ServiceInfo> = {
  tvistemal: {
    intro: 'De flesta tvister handlar om pengar, avtal eller skadestånd, och många av dem går att lösa innan de når domstol. Vi bedömer hur starkt ditt läge är, förhandlar med motparten och för din talan i domstol eller skiljeförfarande när det behövs.',
    help: ['Bedömning av rättsligt läge och processrisk', 'Förhandling och förlikning', 'Stämningsansökan och svaromål', 'Ombud i tingsrätt och hovrätt', 'Skiljeförfarande'],
    audience: 'För privatpersoner och företag',
  },
  migrationsratt: {
    intro: 'Ett beslut om uppehållstillstånd påverkar hela livssituationen. Vi hjälper dig att lägga fram ansökan på rätt sätt från början och företräder dig om Migrationsverket säger nej och beslutet ska överklagas till migrationsdomstol.',
    help: ['Uppehålls- och arbetstillstånd', 'Familjeåterförening', 'Överklagande av Migrationsverkets beslut', 'Ombud i migrationsdomstol'],
    audience: 'För privatpersoner, familjer och arbetsgivare',
    langs: LANGS,
  },
  medborgarskap: {
    intro: 'Svenskt medborgarskap förvärvas genom ansökan eller anmälan. Vi går igenom om villkoren är uppfyllda innan du ansöker och biträder dig om Migrationsverket avslår ansökan.',
    help: ['Bedömning av villkoren för medborgarskap', 'Ansökan och anmälan', 'Överklagande av avslag'],
    audience: 'För privatpersoner',
    langs: LANGS,
  },
  hyresratt: {
    intro: 'Tvister mellan hyresgäst och hyresvärd gäller ofta uppsägning, besittningsskydd, hyrans storlek eller andrahandsuthyrning. Vi ger råd tidigt och företräder dig i hyresnämnden och i domstol.',
    help: ['Uppsägning och besittningsskydd', 'Hyra och andrahandsuthyrning', 'Ombud i hyresnämnden och domstol'],
    audience: 'För hyresgäster och hyresvärdar',
  },
  'kommersiell-hyresratt': {
    intro: 'Lokalhyresavtalet är ofta ett av verksamhetens viktigaste avtal. Vi granskar och förhandlar avtal och biträder när hyresvärden säger upp avtalet eller vill ändra villkoren, bland annat i frågor om ersättning vid uppsägning.',
    help: ['Upprättande och granskning av lokalhyresavtal', 'Uppsägning och villkorsändring', 'Ersättning vid uppsägning', 'Förhandling med hyresvärd eller hyresgäst'],
    audience: 'För företag, vårdgivare och fastighetsägare',
  },
  fastighetsratt: {
    intro: 'Ett fastighetsköp är för de flesta den största affären i livet. Vi granskar köpehandlingar och biträder när det uppstår tvist om fel i fastigheten, servitut eller gränser.',
    help: ['Fastighetsköp och köpeavtal', 'Fel i fastighet', 'Servitut och gränsfrågor'],
    audience: 'För privatpersoner och företag',
  },
  entreprenadratt: {
    intro: 'Bygg- och anläggningsprojekt regleras ofta av branschens standardavtal, och det är avtalet som avgör hur ändringar, fel och förseningar ska hanteras. Vi biträder beställare och entreprenörer från avtal till slutreglering och tvist.',
    help: ['Granskning och förhandling av entreprenadavtal', 'Ändrings- och tilläggsarbeten', 'Fel, dröjsmål och slutreglering', 'Ombud i domstol och skiljeförfarande'],
    audience: 'För beställare, entreprenörer och privatpersoner',
  },
  familjeratt: {
    intro: 'Familjerättsliga frågor är ofta både juridiskt och personligt svåra. Vi hjälper till med avtal som förebygger tvister och företräder dig vid bodelning och i frågor om vårdnad, boende och umgänge.',
    help: ['Äktenskapsförord och samboavtal', 'Bodelning vid skilsmässa eller separation', 'Vårdnad, boende och umgänge', 'Ombud i tingsrätt'],
    audience: 'För privatpersoner',
  },
  arvsratt: {
    intro: 'Ett genomtänkt testamente gör det lättare för dem som blir kvar. Vi upprättar testamenten och biträder dödsbon och arvingar vid boutredning, arvskifte och tvister om arv.',
    help: ['Testamente', 'Boutredning och arvskifte', 'Tvister om arv och laglott'],
    audience: 'För privatpersoner och dödsbon',
  },
  affarsjuridik: {
    intro: 'Vi är juridisk rådgivare åt företag i det dagliga arbetet: avtal med kunder och leverantörer, bolagsfrågor och tvister. Målet är avtal som håller och problem som löses innan de blir dyra.',
    help: ['Kommersiella avtal', 'Bolagsrätt och aktieägaravtal', 'Kommersiella tvister', 'Rådgivning på svenska och engelska'],
    audience: 'För företag och företagare',
  },
};
