// llms.txt är ett frivilligt förslag (llmstxt.org), inte en etablerad rankingfaktor.
// Filen speglar bara det som redan är publicerat och synligt på webbplatsen.
import { getNews, getGuides, newsPath, guidePath } from '../lib/content';
import { SITE } from '../data/site';
import { AREAS } from '../data/areas';

export async function GET() {
  const news = await getNews('sv');
  const guides = await getGuides('sv');
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} är en juristbyrå i Stockholm (org.nr ${SITE.orgNumber}) som arbetar med svensk rätt inom tvistemål och civilrätt, migrationsrätt och medborgarskap, hyres- och fastighetsrätt, entreprenadrätt, familje- och arvsrätt, affärsjuridik samt vårdgivar- och tandvårdsjuridik.`,
    '',
    `Kontakt: ${SITE.phoneDisplay}, ${SITE.email}, ${SITE.address.careOf}, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}.`,
    '',
    '## Rättsområden',
    ...AREAS.map((a) => `- [${a.name}](${SITE.url}${a.path})`),
  ];
  if (news.length) lines.push('', '## Nyheter & analys', ...news.map((n) => `- [${n.data.title}](${SITE.url}${newsPath(n)}): ${n.data.lead}`));
  if (guides.length) lines.push('', '## Juridisk kunskap', ...guides.map((g) => `- [${g.data.title}](${SITE.url}${guidePath(g)}): ${g.data.lead}`));
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
