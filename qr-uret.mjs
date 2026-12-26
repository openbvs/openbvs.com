/** Derlemeden önce çalışır: telefonda açılabilen her program için public/qr/<id>.svg üretir (adres: openbvs.com/get/<id>). */
import fs from 'node:fs';
import QRCode from 'qrcode';
import ts from 'typescript';

const js = ts.transpileModule(fs.readFileSync('lib/veri.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { veri } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
fs.mkdirSync('public/qr', { recursive: true });
for (const p of [...veri.onecikan, ...veri.programlar].filter((x) => x.rozetler.length && !x.yakinda)) {
  fs.writeFileSync(`public/qr/${p.id}.svg`, await QRCode.toString(`https://openbvs.com/get/${p.id}`, { type: 'svg', errorCorrectionLevel: 'M', margin: 3 }));
}
