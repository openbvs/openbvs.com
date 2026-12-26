/** Paylaşım görselleri: her program için public/og/<id>.png (1200×630). Program eklenince ya da adı/cümlesi değişince elle çalıştırılır:
 *  node og-uret.mjs <playwright-core kurulu klasör>   (ör. pdf-kimliksiz deposu)
 *  Derleme, görseli eksik programda durur (derleme-oncesi.mjs). Büyük simge ek/simge/ altında, yoksa public/apps/ kullanılır. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { paylasilan } from './derleme-oncesi.mjs';

const { chromium } = createRequire(path.resolve(process.argv[2] ?? '.', 'x.js'))('playwright-core');
const veriUrl = (f, tur) => `data:${tur};base64,${fs.readFileSync(f).toString('base64')}`;
const simge = (p) => {
  const aday = [[`ek/simge/${p.ikon}.png`, 'image/png'], [`ek/simge/${p.ikon}.svg`, 'image/svg+xml'], [`public/apps/${p.ikon}-icon.webp`, 'image/webp']];
  return veriUrl(...aday.find(([f]) => fs.existsSync(f)));
};
const yazi = fs.readFileSync('public/fonts/fonts.css', 'utf8').replace(/url\(["']?([^"')]+)["']?\)/g, (_, u) => `url(${veriUrl(`public/fonts/${path.basename(u)}`, 'font/woff2')})`);
const kac = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const marka = veriUrl('public/openbvs-sea.svg', 'image/svg+xml');

/** Her şey ortadaki 600 px içinde: WhatsApp kareye kırpınca ad ve cümle kesilmez. */
const sayfa = (p) => `<!doctype html><meta charset="utf-8"><style>${yazi}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#0A0F1D;color:#F4F6FB;font-family:'IBM Plex Sans';display:flex;justify-content:center}
main{width:600px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:36px 0 30px}
.s{width:184px;height:184px;border-radius:42px;display:block}
h1{font:500 74px/1.04 Newsreader;letter-spacing:-.02em;margin:28px 0 14px;white-space:nowrap}
p{font-size:29px;line-height:1.36;color:#B9C3D8;text-wrap:balance}
.m{display:flex;align-items:center;gap:12px;margin-top:30px;font-size:28px;letter-spacing:-.02em}.m img{width:40px;height:40px}.m b{font-weight:600}
</style><main><img class="s" src="${simge(p)}"><h1>${kac(p.ad)}</h1><p>${kac(p.cumle)}</p><div class="m"><img src="${marka}"><span>open<b>bvs</b></span></div></main>`;

fs.mkdirSync('public/og', { recursive: true });
const t = await chromium.launch({ channel: 'chrome' });
const s = await t.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of paylasilan) {
  await s.setContent(sayfa(p)); await s.evaluate(() => document.fonts.ready);
  const tasma = await s.evaluate(() => {
    const h = document.querySelector('h1'); let b = 74;
    while (h.scrollWidth > 600 && b > 40) h.style.fontSize = `${--b}px`;
    const m = document.querySelector('main'); return h.scrollWidth > 600 || m.scrollHeight > 630;
  });
  if (tasma) throw new Error(`${p.id}: metin görsele sığmıyor`);
  await s.screenshot({ path: `public/og/${p.id}.png` });
}
await t.close();
console.log('paylaşım görseli:', paylasilan.length);
