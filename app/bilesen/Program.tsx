import { veri } from '@/lib/veri';
import { Logo } from './Logo';

type P = (typeof veri.programlar)[number];

export function Program({ p }: { p: P }) {
  return (
    <article className={p.rozetler.length ? 'prog' : 'prog soon'} id={`p-${p.id}`}>
      <div className="prog-bas">
        <img src={`/apps/${p.ikon}-icon.webp`} alt="" width={64} height={64} loading="lazy" />
        <div><span className="kicker">{p.etiket}</span><h3>{p.ad}</h3></div>
      </div>
      <p className="cumle">{p.cumle}</p>
      <ul className="madde">{p.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>
      <div className="rozetler">
        {p.rozetler.map((r) => (
          <a key={r.tur} className={`rozet r-${r.tur}`} href={r.url} rel="noopener">
            <Logo tur={r.tur as keyof typeof veri.svg} /><span>{veri.rozetAd[r.tur as keyof typeof veri.rozetAd]}</span>
          </a>
        ))}
        {p.yakinda && <span className="yakinda">{p.yakinda}</span>}
      </div>
    </article>
  );
}
