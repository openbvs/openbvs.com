import { veri } from '@/lib/veri';
import { Logo } from './Logo';

type P = {
  id: string; ikon: string; ad: string; etiket: string; cumle: string;
  maddeler: readonly string[]; rozetler: readonly { tur: string; url: string }[]; yakinda: string | null;
};

/** Program kutusu. `ai` öne çıkan (yapay zekâ destekli) büyük kutu. Bağlantılar hep yeni sekmede açılır. */
export function Program({ p, ai = false }: { p: P; ai?: boolean }) {
  const cls = ['prog', p.rozetler.length ? '' : 'soon', ai ? 'ai' : ''].filter(Boolean).join(' ');
  return (
    <article className={cls} id={`p-${p.id}`}>
      <div className="prog-bas">
        <img src={`/apps/${p.ikon}-icon.webp`} alt="" width={ai ? 76 : 64} height={ai ? 76 : 64} loading="lazy" />
        <div>
          {ai && <span className="ai-rozet">AI-supported</span>}
          <span className="kicker">{p.etiket}</span><h3>{p.ad}</h3>
        </div>
      </div>
      <p className="cumle">{p.cumle}</p>
      <ul className="madde">{p.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>
      {p.yakinda && <span className="yakinda">{p.yakinda}</span>}
      <div className="rozetler">
        {p.rozetler.map((r) => (
          <a key={r.tur} className={`rozet r-${r.tur}`} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.ad}: ${veri.rozetAd[r.tur as keyof typeof veri.rozetAd]} (opens in a new tab)`}>
            <Logo tur={r.tur as keyof typeof veri.svg} /><span>{veri.rozetAd[r.tur as keyof typeof veri.rozetAd]}</span>
          </a>
        ))}
      </div>
    </article>
  );
}
