// Används bara när sajten publiceras under en undersökväg, t.ex. https://fazzaaz.github.io/kontralaw/
// innan den egna domänen är kopplad. Skriver om rotrelativa länkar i dist/ till BASE_PATH.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) process.exit(0);
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const file of walk('dist')) {
  if (!/\.(html|css)$/.test(file)) continue;
  let t = readFileSync(file, 'utf8');
  t = t.replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|, )\/(?!\/)/g, `$1${base}/`)}"`);
  t = t.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`).replace(/url\(\/_astro\//g, `url(${base}/_astro/`);
  writeFileSync(file, t);
}
console.log(`Rebased dist/ to ${base}/`);
