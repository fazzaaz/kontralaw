// robots.txt genereras vid bygget.
// Princip: sökrobotar (indexering och AI-sökning) tillåts. Robotar för AI-träning blockeras
// tills Kontra separat har fattat beslut om AI-träning. Se SEO.md för källor och motivering.
const PREVIEW = import.meta.env.PUBLIC_PREVIEW === '1' || import.meta.env.PUBLIC_STAGING === '1';

const TRAINING_BOTS = [
  'GPTBot',            // OpenAI – träning
  'ClaudeBot',         // Anthropic – träning
  'Google-Extended',   // Google – träning och grounding i Googles AI-produkter utanför Sök (påverkar inte Google Sök, AI Overviews eller AI Mode)
  'Applebot-Extended', // Apple – träning
  'CCBot',             // Common Crawl – används ofta för träning
  'Meta-ExternalAgent',// Meta – träning
];

export function GET() {
  const body = PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : [
        '# Sök- och svarsmotorer: tillåtna (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot m.fl.)',
        'User-agent: *',
        'Allow: /',
        '',
        '# AI-träning: blockerad tills vidare (separat beslut krävs)',
        ...TRAINING_BOTS.map((b) => `User-agent: ${b}`),
        'Disallow: /',
        '',
        'Sitemap: https://kontralaw.com/sitemap-index.xml',
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
