import type React from "react";
import { veri } from '@/lib/veri';
import { paylasilir, sayfa, telefonda, type ProgramT as P } from '@/lib/program';
import { Paylas } from './Paylas';

const IKON: Record<string, React.ReactElement> = {
  web: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M3.6 7h16.8M3.6 17h16.8"/></svg>,
  windows: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 10.5l5 5 5-5M4 20.5h16"/></svg>,
  github: <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>,
};
const ROZET: Record<string, string> = { web: 'web.svg', apple: 'app-store.svg', play: 'google-play.png', chrome: 'chrome-web-store.png', windows: 'windows.svg', github: 'github.svg' };

/** Mağaza ve bağlantı rozetleri: kartta ve program sayfasında aynı. */
export function Rozetler({ p }: { p: P }) {
  return (
    <div className="rozetler">
      {p.rozetler.map((r) => (
        <a key={r.tur} className={IKON[r.tur] ? `rozet-ikon r-${r.tur}` : `rozet-img r-${r.tur}`} title={veri.rozetAd[r.tur as keyof typeof veri.rozetAd]} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.ad}: ${veri.rozetAd[r.tur as keyof typeof veri.rozetAd]} (opens in a new tab)`}>
          {IKON[r.tur] ?? <img src={`/badges/${ROZET[r.tur]}`} alt="" height={40} loading="lazy" />}
        </a>
      ))}
    </div>
  );
}

/** Program kutusu. `ai` öne çıkan (yapay zekâ destekli) büyük kutu. Bağlantılar hep yeni sekmede açılır. `yeni` en üstteki kısa kutu (maddesiz). `tek` /get sayfası: ad, sayfanın ana başlığı olur. Ad ve simge programın tanıtım sayfasına gider. */
export function Program({ p, ai = false, yeni = false, tek = false }: { p: P; ai?: boolean; yeni?: boolean; tek?: boolean }) {
  const Baslik = tek ? 'h1' : 'h3';
  const cls = ['prog', p.rozetler.length ? '' : 'soon', ai ? 'ai' : '', yeni ? 'yeni' : ''].filter(Boolean).join(' ');
  return (
    <article className={cls} id={`${yeni ? 'new' : 'p'}-${p.id}`}>
      <div className="prog-bas">
        <img src={`/apps/${p.ikon}-icon.webp`} alt="" width={ai ? 76 : 64} height={ai ? 76 : 64} loading="lazy" />
        <div>
          {ai && <span className="ai-rozet">AI-supported</span>}
          {yeni && <span className="ai-rozet">New</span>}
          <span className="kicker">{p.etiket}</span><Baslik><a className="prog-ad" href={sayfa(p.id)}>{p.ad}</a></Baslik>
        </div>
      </div>
      <p className="cumle">{p.cumle}</p>
      {!yeni && <ul className="madde">{p.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>}
      {p.yakinda && <span className="yakinda">{p.yakinda}</span>}
      <a className="daha" href={sayfa(p.id)} aria-label={`More about ${p.ad}`}>What it does, how to get it →</a>
      <Rozetler p={p} />
      {paylasilir(p) && <Paylas id={p.id} ad={p.ad} cumle={p.cumle} qr={telefonda(p)} />}
    </article>
  );
}
