/** Derlemeden önce çalışır: her paylaşılan program için QR (public/qr/<id>.svg), site haritası ve paylaşım görseli denetimi. */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import QRCode from 'qrcode';
import ts from 'typescript';

const js = ts.transpileModule(fs.readFileSync('lib/veri.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { veri } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
/** lib/program.ts `paylasilir` ile aynı koşul. */
export const paylasilan = [...veri.onecikan, ...veri.programlar].filter((p) => p.rozetler.length && !p.yakinda);

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  fs.mkdirSync('public/qr', { recursive: true });
  for (const p of paylasilan) {
    fs.writeFileSync(`public/qr/${p.id}.svg`, await QRCode.toString(`https://openbvs.com/get/${p.id}`, { type: 'svg', errorCorrectionLevel: 'M', margin: 3 }));
  }
  const eksik = paylasilan.filter((p) => !fs.existsSync(`public/og/${p.id}.png`)).map((p) => p.id);
  if (eksik.length) { console.error(`Paylaşım görseli yok: ${eksik.join(', ')} → node og-uret.mjs <playwright-core kurulu klasör>`); process.exit(1); }

  const yasal = fs.readdirSync('public/legal').filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => `/legal/${f.slice(0, -5)}`).sort();
  const adres = ['/', ...[...veri.onecikan, ...veri.programlar].map((p) => `/programs/${p.id}`), '/legal/', ...yasal];
  fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${adres.map((a) => `<url><loc>https://openbvs.com${a}</loc></url>`).join('')}</urlset>\n`);
}
